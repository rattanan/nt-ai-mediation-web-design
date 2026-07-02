import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'We cut our average recovery time in half and dramatically reduced legal spend. The AI prioritization is a game changer for our portfolio.',
    name: 'Suchada P.',
    role: 'Head of Collections, National Bank',
    initials: 'SP',
  },
  {
    quote:
      'I finally reached a repayment plan I could actually afford — without ever stepping into a courtroom. The process felt fair and fast.',
    name: 'Anucha T.',
    role: 'Debtor',
    initials: 'AT',
  },
  {
    quote:
      'The mediator dashboard and AI assistant let me handle three times the caseload while keeping every party well informed.',
    name: 'Kanya R.',
    role: 'Certified Mediator',
    initials: 'KR',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-accent-blue">
            Testimonials
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Outcomes people trust
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-sm"
            >
              <Quote className="size-8 text-primary" aria-hidden="true" />
              <blockquote className="mt-5 text-pretty text-base leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-6">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-foreground">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
