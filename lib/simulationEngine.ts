import { applyMetricDelta } from '@/lib/scoring';
import type { Metrics, SimulationNode } from '@/types/simulation';

type Profile = {
  age: number;
  location: string;
  startingMoney: number;
  traits: string[];
};

const uid = () => Math.random().toString(36).slice(2, 10);

export function buildInitialNodes(scenario: string, profile: Profile): SimulationNode[] {
  const baseYear = new Date().getFullYear() + Math.max(0, profile.age - 18);

  return [
    {
      id: uid(),
      year: baseYear,
      title: 'The First Leap',
      description: `You begin: "${scenario}" in ${profile.location} with $${profile.startingMoney.toLocaleString()} and a focus on ${profile.traits.join(', ') || 'adaptability'}.`,
      choices: [
        {
          id: uid(),
          text: 'Move fast and take high risk opportunities',
          impact: { wealth: 8, influence: 6, happiness: -2, health: -4 },
        },
        {
          id: uid(),
          text: 'Build slowly with sustainable habits',
          impact: { wealth: 4, influence: 2, happiness: 5, health: 6 },
        },
      ],
    },
  ];
}

export function expandFromDecision(
  node: SimulationNode,
  choiceText: string,
  metrics: Metrics,
): { newNodes: SimulationNode[]; updatedMetrics: Metrics } {
  const choice = node.choices.find((entry) => entry.text === choiceText);
  const updatedMetrics = applyMetricDelta(metrics, choice?.impact ?? {});

  return {
    updatedMetrics,
    newNodes: [
      {
        id: uid(),
        parentId: node.id,
        year: node.year + 1,
        title: 'Unexpected Opportunity',
        description:
          'A new collaborator appears and offers resources, but asks for control over your direction.',
        choices: [
          {
            id: uid(),
            text: 'Accept the partnership and scale quickly',
            impact: { wealth: 10, influence: 7, happiness: -3 },
          },
          {
            id: uid(),
            text: 'Decline and keep creative control',
            impact: { wealth: 2, influence: 1, happiness: 6, health: 3 },
          },
        ],
      },
    ],
  };
}
