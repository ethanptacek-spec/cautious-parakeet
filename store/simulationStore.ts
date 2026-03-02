'use client';

import { create } from 'zustand';
import type { Metrics, SimulationNode } from '@/types/simulation';

type StoreState = {
  simulationId: string | null;
  nodes: SimulationNode[];
  currentNode: SimulationNode | null;
  metrics: Metrics;
  history: string[];
  setSimulation: (payload: { simulationId: string; nodes: SimulationNode[] }) => void;
  addNodes: (nodes: SimulationNode[]) => void;
  selectChoice: (choice: string) => void;
  updateMetrics: (metrics: Metrics) => void;
};

const defaultMetrics: Metrics = {
  wealth: 50,
  happiness: 50,
  health: 50,
  influence: 50,
};

export const useSimulationStore = create<StoreState>((set) => ({
  simulationId: null,
  nodes: [],
  currentNode: null,
  metrics: defaultMetrics,
  history: [],
  setSimulation: ({ simulationId, nodes }) =>
    set({
      simulationId,
      nodes,
      currentNode: nodes[0] ?? null,
      history: [],
    }),
  addNodes: (newNodes) =>
    set((state) => ({
      nodes: [...state.nodes, ...newNodes],
      currentNode: newNodes[0] ?? state.currentNode,
    })),
  selectChoice: (choice) =>
    set((state) => ({
      history: [...state.history, choice],
    })),
  updateMetrics: (metrics) => set({ metrics }),
}));
