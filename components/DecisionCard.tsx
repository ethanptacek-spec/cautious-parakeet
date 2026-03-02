import type { SimulationNode } from '@/types/simulation';

type DecisionCardProps = {
  node: SimulationNode | null;
  onSelectChoice: (choice: string) => void;
};

export default function DecisionCard({ node, onSelectChoice }: DecisionCardProps) {
  if (!node) {
    return <section className="card p-4 text-sm text-slate-300">No active node yet.</section>;
  }

  return (
    <section className="card p-5">
      <p className="text-xs uppercase tracking-wider text-indigo-300">Decision point</p>
      <h3 className="mt-1 text-lg font-semibold">{node.title}</h3>
      <p className="mt-2 text-sm text-slate-300">{node.description}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {node.choices.map((choice) => (
          <button
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm transition hover:border-indigo-400"
            key={choice.id}
            onClick={() => onSelectChoice(choice.text)}
            type="button"
          >
            {choice.text}
          </button>
        ))}
      </div>
    </section>
  );
}
