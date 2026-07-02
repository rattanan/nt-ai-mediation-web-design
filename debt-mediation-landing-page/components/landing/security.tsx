import { ShieldCheck, Lock, ScrollText, KeyRound } from 'lucide-react'

const items = [
  {
    icon: ShieldCheck,
    title: 'PDPA Compliant',
    description:
      'Fully aligned with the Personal Data Protection Act to safeguard every party.',
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description:
      'All documents and conversations are encrypted in transit and at rest.',
  },
  {
    icon: ScrollText,
    title: 'Audit Logs',
    description:
      'Every action is recorded, giving you a complete and tamper-evident trail.',
  },
  {
    icon: KeyRound,
    title: 'Secure Authentication',
    description:
      'Multi-factor authentication and role-based access protect every account.',
  },
]

export function Security() {
  return (
    <section id="security" className="scroll-mt-20 bg-card/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold text-accent-blue">
              Security &amp; compliance
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Enterprise-grade trust, built in
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Security is at the core of every mediation. We meet the standards
              expected by government agencies and enterprise creditors.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-xl bg-success/15 text-success">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium">
                Independently audited &amp; PDPA-certified infrastructure
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-foreground">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
