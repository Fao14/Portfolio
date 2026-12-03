import type { ReactNode } from 'react'
import { projects, type Project } from '../data/projects'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { Button, Container, ScreenFrame } from '../components/ui'

const sections = [
  { id: 'problem', label: 'Problem' },
  { id: 'users', label: 'Users' },
  { id: 'process', label: 'Process' },
  { id: 'solution', label: 'Solution' },
  { id: 'outcome', label: 'Outcome' },
]

// Figma captures taller than this ratio scroll inside their frame.
const isTall = (src: string) => /mchezaji-design|figma-full|pedni-design/.test(src)

export function CaseStudy({ project }: { project: Project }) {
  const cs = project.caseStudy
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      {/* Header */}
      <Container className="pt-10 md:pt-14">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm font-semibold text-body hover:text-brand">
          <Icon name="arrowLeft" className="size-4" /> All work
        </Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand">
          Case study · {project.category}
        </p>
        <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-7xl">{project.name}</h1>
        <p className="mt-5 max-w-3xl font-serif text-2xl leading-snug text-ink sm:text-3xl">{cs.tagline}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 md:grid-cols-4">
          {cs.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{f.label}</dt>
              <dd className="mt-1 font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
        {project.liveUrl && (
          <div className="mt-6">
            <Button href={project.liveUrl} icon="arrowUpRight">
              Visit live site
            </Button>
          </div>
        )}
      </Container>

      <Container className="mt-12">
        <div className={`rounded-[2rem] p-4 sm:p-10 ${project.tint}`}>
          <ScreenFrame
            src={cs.cover}
            alt={`${project.name} design`}
            tall={isTall(cs.cover)}
            eager
            className="mx-auto max-w-5xl"
          />
        </div>
      </Container>

      {/* Body with section nav */}
      <Container className="grid gap-10 py-16 lg:grid-cols-[170px_1fr] lg:gap-16 md:py-24">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ol className="sticky top-24 space-y-3 border-l border-line pl-5 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-body transition-colors hover:text-brand">
                  <span className="mr-2 font-serif text-brand italic">0{i + 1}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-24">
          {/* Problem */}
          <Section id="problem" number="01" label="The Problem" heading={cs.problem.heading}>
            <p className="max-w-3xl text-lg leading-relaxed text-body">{cs.problem.text}</p>
            <div className="mt-8 rounded-3xl bg-blush p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">The design challenge</p>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {cs.problem.challenges.map((c) => (
                  <li key={c} className="rounded-2xl bg-white p-5 text-sm font-medium leading-relaxed shadow-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          {/* Users */}
          <Section id="users" number="02" label="The Users" heading={cs.users.heading}>
            <div
              className={`grid gap-5 sm:grid-cols-2 ${cs.users.cards.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'}`}
            >
              {cs.users.cards.map((u) => (
                <div key={u.title} className="flex flex-col rounded-3xl border border-line bg-white p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon name={u.icon} />
                  </span>
                  <h3 className="mt-4 font-bold">{u.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{u.need}</p>
                  <p className="mt-4 border-t border-line pt-3 text-xs font-semibold uppercase tracking-wider text-brand">
                    {u.seeking}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* Process */}
          <Section id="process" number="03" label="The Process" heading="How I worked through it">
            <ol className="space-y-14">
              {cs.process.map((step) => (
                <li
                  key={step.title}
                  className={`grid gap-6 ${step.image ? 'md:grid-cols-[0.9fr_1.1fr] md:gap-10' : 'max-w-3xl'}`}
                >
                  <div className="flex gap-5">
                    <span className="font-serif text-4xl leading-none text-brand italic">{step.phase}</span>
                    <div>
                      <h3 className="text-xl font-bold">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-body">{step.text}</p>
                    </div>
                  </div>
                  {step.image && (
                    <ScreenFrame
                      src={step.image}
                      alt={`${project.name}: ${step.title}`}
                      caption={step.caption}
                      tall={isTall(step.image)}
                    />
                  )}
                </li>
              ))}
            </ol>
          </Section>

          {/* Solution */}
          <Section id="solution" number="04" label="The Solution" heading={cs.solution.heading}>
            <p className="max-w-3xl text-lg leading-relaxed text-body">{cs.solution.text}</p>
            <div className={`mt-10 grid gap-10 ${cs.solution.shots.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {cs.solution.shots.map((s) => (
                <div key={s.title}>
                  <ScreenFrame src={s.image} alt={`${project.name}: ${s.title}`} tall={isTall(s.image)} />
                  <h3 className="mt-4 font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{s.text}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Outcome */}
          <Section id="outcome" number="05" label="The Outcome" heading="What it delivered">
            <div className="grid gap-8 md:grid-cols-2">
              <ul className="space-y-3">
                {cs.outcome.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl border border-line bg-white px-5 py-4">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand" />
                    <span className="font-medium">{h}</span>
                  </li>
                ))}
              </ul>
              <blockquote className="rounded-3xl bg-ink p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">What I learned</p>
                <p className="mt-4 font-serif text-2xl leading-snug">{cs.outcome.reflection}</p>
              </blockquote>
            </div>
          </Section>
        </div>
      </Container>

      {/* Next project */}
      {next && next.slug !== project.slug && (
        <Container className="pb-20">
          <Link
            to={`/projects/${next.slug}`}
            className="group flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-ink/5 sm:flex-row sm:items-center sm:p-12"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Next case study</p>
              <p className="mt-2 text-3xl font-bold tracking-tight group-hover:text-brand sm:text-4xl">{next.name}</p>
              <p className="mt-2 max-w-xl text-body">{next.problemShort}</p>
            </div>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand text-white transition-transform group-hover:translate-x-1">
              <Icon name="arrowRight" />
            </span>
          </Link>
        </Container>
      )}
    </article>
  )
}

function Section({
  id,
  number,
  label,
  heading,
  children,
}: {
  id: string
  number: string
  label: string
  heading: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
        <span className="mr-2 font-serif text-base normal-case tracking-normal italic">{number}</span>
        {label}
      </p>
      <h2 className="mt-3 mb-8 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h2>
      {children}
    </section>
  )
}
