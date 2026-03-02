import { NextResponse } from 'next/server';
import { expandFromDecision } from '@/lib/simulationEngine';
import type { Metrics, SimulationNode } from '@/types/simulation';

export async function POST(request: Request) {
  const body = (await request.json()) as {
    nodeId: string;
    choice: string;
    currentNode: SimulationNode;
    currentMetrics: Metrics;
  };

  const result = expandFromDecision(body.currentNode, body.choice, body.currentMetrics);

  return NextResponse.json(result);
}
