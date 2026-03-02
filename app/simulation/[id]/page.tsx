import Link from 'next/link';

type SimulationPageProps = {
  params: { id: string };
};

export default function SimulationDetailPage({ params }: SimulationPageProps) {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16">
      <section className="card w-full p-8 text-center">
        <p className="text-sm text-slate-400">Saved simulation</p>
        <h1 className="mt-2 text-2xl font-bold">Simulation #{params.id}</h1>
        <p className="mt-3 text-slate-300">
          In the full product this page would load timeline history, replay controls, and share links.
        </p>
        <Link className="mt-5 inline-block text-indigo-300 underline" href="/simulate">
          Back to active simulation
        </Link>
      </section>
    </main>
  );
}
