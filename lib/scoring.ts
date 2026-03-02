import type { Metrics } from '@/types/simulation';

const clamp = (value: number) => Math.max(0, Math.min(100, value));

export function applyMetricDelta(
  metrics: Metrics,
  delta: Partial<Metrics>,
): Metrics {
  return {
    wealth: clamp(metrics.wealth + (delta.wealth ?? 0)),
    happiness: clamp(metrics.happiness + (delta.happiness ?? 0)),
    health: clamp(metrics.health + (delta.health ?? 0)),
    influence: clamp(metrics.influence + (delta.influence ?? 0)),
  };
}
