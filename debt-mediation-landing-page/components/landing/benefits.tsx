import { Check, HandCoins, Landmark, Gavel } from 'lucide-react'

const groups = [
  {
    icon: HandCoins,
    audience: 'For Debtors',
    points: [
      'Reduce your debt burden',
      'Flexible repayment plans',
      'No court appearances',
      'Fast, transparent process',
    ],
  },
  {
    icon: Landmark,
    audience: 'For Creditors',
    highlighted: true,
    points: [
      'Higher recovery rate',
      'Lower legal costs',
      'AI-based case prioritization',
      'Faster resolutions at scale',
    ],
  },
  {
    icon: Gavel,
    audience: 'For Mediators',
    points: [
      'Powerful case management',
      'Built-in AI assistant',
      'Smart scheduling tools',
      'Performance analytics',
    ],
  },
]

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-accent-blue">
            Benefits
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Built for every party at the table
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            A fairer, faster outcome for debtors, creditors, and the mediators
            who bring them together.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.audience}
              className={
                group.highlighted
                  ? 'rounded-3xl border border-primary/40 bg-card p-8 shadow-lg ring-1 ring-primary/20'
                  : 'rounded-3xl border border-border bg-card p-8 shadow-sm'
              }
            >
              <span
                className={
                  group.highlighted
                    ? 'flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground'
                    : 'flex size-12 items-center justify-center rounded-xl bg-primary/15 text-foreground'
                }
              >
                <group.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{group.audience}</h3>
              <ul className="mt-6 space-y-3.5">
                {group.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
