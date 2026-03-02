'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

export default function ScenarioInput() {
  const router = useRouter();
  const [scenario, setScenario] = useState('What if I start a tech startup at 16?');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams({ scenario });
    router.push(`/simulate?${query.toString()}`);
  };

  return (
    <form className="card space-y-4 p-6" onSubmit={onSubmit}>
      <label className="block text-sm font-medium text-slate-200" htmlFor="scenario">
        Describe your scenario
      </label>
      <textarea
        id="scenario"
        className="h-28 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm outline-none ring-indigo-400 transition focus:ring"
        onChange={(event) => setScenario(event.target.value)}
        value={scenario}
      />
      <button
        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
        type="submit"
      >
        Generate Simulation
      </button>
    </form>
  );
}
