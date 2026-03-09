const tasks = [
  "Plan top priorities",
  "Review backend tasks",
  "Ship product polish",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#07080b] px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <div>
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-zinc-400">
              FocusFlow
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              Productivity dashboard starter with focus-first structure.
            </h1>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard label="Today" value="06 tasks" />
              <StatCard label="Focus rate" value="87%" />
              <StatCard label="Sessions" value="04" />
              <StatCard label="Momentum" value="Stable" />
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">
                Priority queue
              </p>
              <div className="mt-4 space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200"
                  >
                    {task}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-6">
      <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">
        {label}
      </p>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}
