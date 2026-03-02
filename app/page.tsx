import Link from 'next/link';
import ScenarioInput from '@/components/ScenarioInput';

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-14">
      <section className="space-y-5 text-center">
        <p className="inline-block rounded-full border border-indigo-400/40 bg-indigo-400/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-indigo-300">
          What if simulator
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          AI Reality Simulator
        </h1>
        <p className="mx-auto max-w-2xl text-slate-300">
          Enter any scenario and watch branching life outcomes unfold through choices,
          milestones, and dynamic score changes.
        </p>
      </section>

      <ScenarioInput />

      <section className="card p-6">
        <h2 className="mb-3 text-lg font-semibold">Try these scenario prompts</h2>
        <ul className="grid gap-3 text-sm text-slate-300 md:grid-cols-2">
          <li>• What if I start a tech startup at 16?</li>
          <li>• What if I quit college to become a creator?</li>
          <li>• What if I move to Tokyo and learn robotics?</li>
          <li>• What if I invest aggressively from age 21?</li>
        </ul>
      </section>

      <div className="text-center">
        <Link className="text-sm text-slate-400 underline" href="/simulate">
          Jump straight into a sample simulation
        </Link>
      </div>
    </main>
  );
}
