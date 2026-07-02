import {
  MessagesSquare,
  Sparkles,
  Video,
  FileText,
  PenTool,
  FileCheck,
} from 'lucide-react'

const features = [
  {
    icon: MessagesSquare,
    title: 'AI Interview',
    description:
      'A guided AI conversation gathers case details, financial context, and goals — in minutes, not meetings.',
  },
  {
    icon: Sparkles,
    title: 'Smart Case Matching',
    description:
      'Our AI pairs each case with the best certified mediator based on expertise, workload, and outcomes.',
  },
  {
    icon: Video,
    title: 'Video Mediation',
    description:
      'Secure, built-in video rooms let all parties meet, negotiate, and reach agreement remotely.',
  },
  {
    icon: FileText,
    title: 'Document Generation',
    description:
      'Auto-generate compliant case documents, disclosures, and repayment schedules from your data.',
  },
  {
    icon: PenTool,
    title: 'Digital Signature',
    description:
      'Legally binding e-signatures let every party sign settlements from any device, instantly.',
  },
  {
    icon: FileCheck,
    title: 'Settlement Agreement',
    description:
      'Generate enforceable settlement agreements with a clear audit trail and archived records.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-accent-blue">
            Platform features
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to resolve disputes
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            A complete, AI-assisted workflow from first contact to a signed,
            enforceable settlement.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-foreground transition-colors group-hover:bg-primary">
                <feature.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
