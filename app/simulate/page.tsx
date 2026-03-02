'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import DecisionCard from '@/components/DecisionCard';
import LoadingScreen from '@/components/LoadingScreen';
import MetricsPanel from '@/components/MetricsPanel';
import TimelineGraph from '@/components/TimelineGraph';
import { useSimulationStore } from '@/store/simulationStore';
import type { Metrics, SimulationNode } from '@/types/simulation';

type SimulateResponse = {
  simulationId: string;
  nodes: SimulationNode[];
};

type DecisionResponse = {
  newNodes: SimulationNode[];
  updatedMetrics: Metrics;
};

export default function SimulatePage() {
  const params = useSearchParams();
  const scenario = params.get('scenario') ?? 'What if I start a tech startup at 16?';

  const [loading, setLoading] = useState(true);
  const {
    simulationId,
    nodes,
    currentNode,
    metrics,
    setSimulation,
    addNodes,
    selectChoice,
    updateMetrics,
  } = useSimulationStore();

  useEffect(() => {
    const createSimulation = async () => {
      setLoading(true);
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario,
          profile: {
            age: 16,
            location: 'San Francisco',
            startingMoney: 5000,
            traits: ['curiosity', 'persistence'],
          },
        }),
      });

      const data = (await response.json()) as SimulateResponse;
      setSimulation({ simulationId: data.simulationId, nodes: data.nodes });
      setLoading(false);
    };

    void createSimulation();
  }, [scenario, setSimulation]);

  const handleChoice = async (choice: string) => {
    if (!simulationId || !currentNode) return;
    selectChoice(choice);

    const response = await fetch('/api/decision', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        simulationId,
        nodeId: currentNode.id,
        choice,
        currentNode,
        currentMetrics: metrics,
      }),
    });

    const data = (await response.json()) as DecisionResponse;
    addNodes(data.newNodes);
    updateMetrics(data.updatedMetrics);
  };

  const summary = useMemo(
    () =>
      `Current trajectory: Wealth ${metrics.wealth}, Happiness ${metrics.happiness}, Health ${metrics.health}, Influence ${metrics.influence}.`,
    [metrics],
  );

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 px-5 py-8">
      <header className="card p-5">
        <h1 className="text-2xl font-bold">Simulation Engine</h1>
        <p className="mt-2 text-sm text-slate-300">Scenario: {scenario}</p>
        <p className="mt-1 text-xs text-slate-400">{summary}</p>
      </header>

      {loading ? (
        <LoadingScreen />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            <TimelineGraph currentNodeId={currentNode?.id} nodes={nodes} />
            <DecisionCard node={currentNode} onSelectChoice={handleChoice} />
          </div>
          <MetricsPanel metrics={metrics} />
        </div>
      )}
    </main>
  );
}
