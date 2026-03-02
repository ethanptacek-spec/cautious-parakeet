import type { Metrics } from '@/types/simulation';

type MetricsPanelProps = {
  metrics: Metrics;
};

const metricStyles: Record<keyof Metrics, string> = {
  wealth: 'bg-emerald-500',
  happiness: 'bg-pink-500',
  health: 'bg-cyan-500',
  influence: 'bg-amber-500',
};

export default function MetricsPanel({ metrics }: MetricsPanelProps) {
  return (
    <section className="card p-5">
      <h3 className="mb-4 text-lg font-semibold">Outcome metrics</h3>
      <div className="space-y-3">
        {(Object.keys(metrics) as (keyof Metrics)[]).map((key) => (
          <div key={key}>
            <div className="mb-1 flex justify-between text-xs uppercase tracking-wider text-slate-300">
              <span>{key}</span>
              <span>{metrics[key]}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <div
                className={`h-2 rounded-full ${metricStyles[key]}`}
                style={{ width: `${metrics[key]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
