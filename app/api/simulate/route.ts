import { NextResponse } from 'next/server';
import { buildInitialNodes } from '@/lib/simulationEngine';

export async function POST(request: Request) {
  const body = (await request.json()) as {
    scenario: string;
    profile: {
      age: number;
      location: string;
      startingMoney: number;
      traits: string[];
    };
  };

  const simulationId = crypto.randomUUID();
  const nodes = buildInitialNodes(body.scenario, body.profile);

  return NextResponse.json({ simulationId, nodes });
}
