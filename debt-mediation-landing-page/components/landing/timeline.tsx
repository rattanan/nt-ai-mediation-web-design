import {
  UserPlus,
  MessageSquareText,
  Upload,
  Sparkles,
  CalendarClock,
  Video,
  FileSignature,
  CircleCheckBig,
} from 'lucide-react'

const steps = [
  { icon: UserPlus, title: 'Register', description: 'Create a secure account as a debtor, creditor, or mediator.' },
  { icon: MessageSquareText, title: 'AI Interview', description: 'Answer a guided AI conversation to capture your case.' },
  { icon: Upload, title: 'Upload Documents', description: 'Securely submit contracts, statements, and evidence.' },
  { icon: Sparkles, title: 'AI Match Mediator', description: 'Get paired with the ideal certified mediator instantly.' },
  { icon: CalendarClock, title: 'Schedule Meeting', description: 'Book a session that works for every party.' },
  { icon: Video, title: 'Online Mediation', description: 'Negotiate together in a secure video mediation room.' },
  { icon: FileSignature, title: 'Settlement Agreement', description: 'Sign an enforceable agreement with digital signatures.' },
  { icon: CircleCheckBig, title: 'Case Closed', description: 'Receive archived records and a full audit trail.' },
]

export function Timeline() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-card/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-accent-blue">
            How it works
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            From dispute to settlement in eight steps
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            A clear, guided journey that keeps everyone aligned at every stage.
          </p>
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-foreground">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-2xl font-bold text-muted-foreground/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
