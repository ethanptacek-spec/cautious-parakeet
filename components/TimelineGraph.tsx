import type { SimulationNode } from '@/types/simulation';

type TimelineGraphProps = {
  nodes: SimulationNode[];
  currentNodeId?: string;
};

export default function TimelineGraph({ nodes, currentNodeId }: TimelineGraphProps) {
  return (
    <div className="card h-[420px] overflow-y-auto p-5">
      <h3 className="mb-4 text-lg font-semibold">Timeline</h3>
      <div className="space-y-4 border-l border-slate-700 pl-4">
        {nodes.map((node) => (
          <article
            className={`rounded-lg border p-4 ${
              node.id === currentNodeId
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-slate-800 bg-slate-900/60'
            }`}
            key={node.id}
          >
            <p className="text-xs uppercase tracking-wider text-slate-400">Year {node.year}</p>
            <h4 className="font-semibold text-slate-100">{node.title}</h4>
            <p className="mt-2 text-sm text-slate-300">{node.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
