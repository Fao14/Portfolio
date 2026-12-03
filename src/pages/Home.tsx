import { useEffect, useRef, useState, type ReactNode } from 'react'
import { projects } from '../data/projects'
import { processSteps, site, skills } from '../data/site'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { Container, Highlight } from '../components/ui'

// The home page reads like a short story told in four chapters.
const chapters = [
  { id: 'about', number: '01', title: 'Hello' },
  { id: 'approach', number: '02', title: 'How I think' },
  { id: 'work', number: '03', title: 'The work' },
  { id: 'together', number: '04', title: "Let's talk" },
]

export function Home() {
  const active = useActiveChapter()

  return (
    <>
      <ChapterNav active={active} />

      {/* Chapter 1: Hello */}
      <Chapter id="about" number="01" title="Hello" className="pt-10 md:pt-16">
        <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
              Hi, I'm <em className="font-serif font-normal italic text-brand">{site.firstName}.</em>
            </h1>
            <p className="mt-6 max-w-xl text-2xl leading-snug font-medium text-ink text-balance sm:text-3xl">
              <Highlight text={site.headline} />
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-medium text-muted">
              {site.availableForWork && (
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 font-semibold text-brand">
                  <span className="size-2 rounded-full bg-brand" /> Open to opportunities
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Icon name="pin" className="size-4 text-brand" /> {site.location}
              </span>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative mx-auto w-full max-w-xs md:max-w-sm">
            <div className="absolute -inset-8 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
            <img
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              className="relative aspect-[4/5] w-full rounded-t-full rounded-b-[2rem] object-cover shadow-2xl shadow-brand/20"
            />
          </Reveal>
        </div>

        <Reveal className="mt-20 grid gap-10 border-t border-line pt-12 md:grid-cols-[1fr_2fr]">
          <p className="font-serif text-3xl leading-tight italic text-ink">A little about me</p>
          <div className="space-y-4 text-lg leading-relaxed text-body">
            {site.about.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </Reveal>

        <ScrollCue to="#approach" label="How I think about design" />
      </Chapter>

      {/* Chapter 2: How I think */}
      <Chapter id="approach" number="02" title="How I think" tone="dark">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Good design starts with the <em className="font-serif font-normal italic text-brand">problem</em>, not
            the screens.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Before I open Figma, I want to know what the business needs and who the people using it are. Every
            project moves through the same four stages.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="relative rounded-3xl border border-white/10 p-7">
              <span className="font-serif text-5xl text-brand italic">0{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
              {i < processSteps.length - 1 && (
                <Icon
                  name="arrowRight"
                  className="absolute top-1/2 -right-3.5 hidden size-5 -translate-y-1/2 text-brand md:block"
                />
              )}
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">What I bring</p>
          <ul className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {skills.map((s) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                  <Icon name={s.icon} />
                </span>
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Chapter>

      {/* Chapter 3: The work */}
      <Chapter id="work" number="03" title="The work">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Four problems, and how I <em className="font-serif font-normal italic text-brand">designed</em> my way
            through them.
          </h2>
        </Reveal>

        <div className="mt-14 space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <Link
                to={`/projects/${p.slug}`}
                className={`group relative block overflow-hidden rounded-[2rem] ${p.tint}`}
                aria-label={`${p.name}: read the story`}
              >
                <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-12 lg:p-14">
                  <div className={p.tint.includes('900') ? 'text-white' : 'text-ink'}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-serif text-4xl text-brand italic">0{i + 1}</span>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] opacity-70">{p.category}</span>
                    </div>
                    <h3 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{p.name}</h3>
                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-brand">The problem</p>
                    <p className="mt-2 text-lg leading-relaxed opacity-80">{p.problemShort}</p>
                    <span className="mt-8 inline-flex items-center gap-3 font-semibold">
                      Read the story
                      <span className="grid size-10 place-items-center rounded-full bg-brand text-white transition-transform group-hover:translate-x-1">
                        <Icon name="arrowRight" className="size-4" />
                      </span>
                    </span>
                  </div>
                  <img
                    src={p.image}
                    alt={`${p.name} design`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="aspect-[16/10] w-full rounded-2xl object-cover object-left-top shadow-2xl shadow-ink/20 transition-transform duration-700 group-hover:scale-[1.02] group-hover:-rotate-[0.5deg]"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border-b-2 border-brand pb-1 font-semibold hover:text-brand"
          >
            More design work, experience & certifications <Icon name="arrowRight" className="size-4" />
          </Link>
        </Reveal>
      </Chapter>

      {/* Chapter 4: Let's talk */}
      <Chapter id="together" number="04" title="Let's talk" className="pb-24">
        <Reveal className="rounded-[2.5rem] bg-blush px-6 py-16 text-center sm:px-12 sm:py-24">
          <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Have a problem worth <em className="font-serif font-normal italic text-brand">designing</em> for?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-body">
            I'm open to design roles, internships and freelance projects. Tell me what you're working on.
          </p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent('Hello Faith')}`}
            className="mt-10 inline-block font-serif text-3xl break-all text-ink italic underline decoration-brand decoration-2 underline-offset-8 hover:text-brand sm:text-5xl"
          >
            {site.email}
          </a>
          <div className="mt-10 flex justify-center gap-3">
            <SocialLink href={site.linkedin} label="LinkedIn" icon="linkedin" />
            <SocialLink href={site.github} label="GitHub" icon="github" />
            <SocialLink href={site.phoneHref} label="Phone" icon="phone" />
          </div>
        </Reveal>
      </Chapter>
    </>
  )
}

function Chapter({
  id,
  number,
  title,
  tone = 'light',
  className = '',
  children,
}: {
  id: string
  number: string
  title: string
  tone?: 'light' | 'dark'
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      data-chapter={id}
      className={`scroll-mt-16 ${tone === 'dark' ? 'bg-ink text-white' : ''}`}
    >
      <Container className={`py-20 md:py-28 ${className}`}>
        <p
          className={`mb-10 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] ${
            tone === 'dark' ? 'text-white/50' : 'text-muted'
          }`}
        >
          <span className="font-serif text-base tracking-normal normal-case text-brand italic">Chapter {number}</span>
          <span className={`h-px flex-1 ${tone === 'dark' ? 'bg-white/15' : 'bg-line'}`} />
          {title}
        </p>
        {children}
      </Container>
    </section>
  )
}

// Fixed progress dots on the right edge showing which chapter you're reading.
function ChapterNav({ active }: { active: string }) {
  return (
    <nav aria-label="Chapters" className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 xl:block">
      <ol className="space-y-4">
        {chapters.map((c) => {
          const on = c.id === active
          return (
            <li key={c.id}>
              <a href={`#${c.id}`} className="group flex items-center justify-end gap-3" aria-current={on ? 'step' : undefined}>
                <span
                  className={`rounded-full bg-white px-2.5 py-1 text-xs font-semibold shadow-sm transition-opacity ${
                    on ? 'text-brand opacity-100' : 'text-body opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {c.number} · {c.title}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    on ? 'h-8 w-2 bg-brand' : 'size-2 bg-muted/40 group-hover:bg-brand'
                  }`}
                />
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function useActiveChapter() {
  const [active, setActive] = useState(chapters[0].id)
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-chapter]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.chapter ?? chapters[0].id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return active
}

// Fades content up as it scrolls into view.
function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li'
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const Tag = as
  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}

function ScrollCue({ to, label }: { to: string; label: string }) {
  return (
    <a href={to} className="group mt-16 inline-flex items-center gap-3 text-sm font-semibold text-body hover:text-brand">
      <span className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-brand">
        <Icon name="arrowRight" className="size-4 rotate-90" />
      </span>
      {label}
    </a>
  )
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      aria-label={label}
      className="grid size-12 place-items-center rounded-full bg-white text-body shadow-sm transition-colors hover:text-brand"
    >
      <Icon name={icon} />
    </a>
  )
}
