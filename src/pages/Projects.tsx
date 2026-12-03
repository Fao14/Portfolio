import { useCallback, useState } from 'react'
import { explorations, projects } from '../data/projects'
import { certifications, coreSkills, experience, memberships, tools } from '../data/site'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { Container, Eyebrow, Lightbox } from '../components/ui'

export function Projects() {
  const [open, setOpen] = useState<{ title: string; subtitle?: string; images: string[] } | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <Container className="pt-14 pb-6 md:pt-20">
        <Eyebrow>Work</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          Case studies & <em className="font-serif font-normal italic text-brand">design work</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-body">
          Products and websites I've designed, from research and structure to the final screens.
        </p>
      </Container>

      {/* Case studies */}
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-xl hover:shadow-ink/5"
            >
              <div className={`p-5 sm:p-7 ${p.tint}`}>
                <img
                  src={p.image}
                  alt={`${p.name} design`}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className="aspect-[16/10] w-full rounded-xl object-cover object-left-top shadow-xl shadow-ink/10 transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">{p.category}</p>
                  {p.status && (
                    <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand-dark">
                      {p.status}
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-2xl font-bold group-hover:text-brand">{p.name}</h2>
                <p className="mt-3 leading-relaxed text-body">{p.problemShort}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
                  Read the case study <Icon name="arrowRight" className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>

      {/* Smaller design pieces */}
      <Container className="py-10">
        <h2 className="text-2xl font-bold">More design work</h2>
        <p className="mt-2 text-body">Smaller Figma pieces and early explorations. Click to view.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {explorations.map((e) => (
            <button
              key={e.title}
              type="button"
              onClick={() => setOpen({ title: e.title, subtitle: e.type, images: e.gallery ?? [e.image] })}
              className="group block overflow-hidden rounded-2xl border border-line bg-white text-left transition-shadow hover:shadow-xl hover:shadow-ink/5"
              aria-label={`View ${e.title} design larger`}
            >
              <div className="overflow-hidden">
                <img
                  src={e.image}
                  alt={`${e.title} design`}
                  loading="lazy"
                  className="aspect-[16/10] w-full border-b border-line object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold group-hover:text-brand">{e.title}</h3>
                <p className="mt-1 text-sm text-muted">{e.type}</p>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {open && <Lightbox title={open.title} subtitle={open.subtitle} images={open.images} onClose={close} />}

      {/* Experience & skills */}
      <Container className="scroll-mt-20 pt-10 pb-20">
        <div id="experience" className="scroll-mt-24" />
        <div className="grid gap-10 rounded-3xl bg-blush p-8 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-xl font-bold">Experience</h2>
            <ol className="mt-6 space-y-7 border-l-2 border-brand/30 pl-6">
              {experience.map((x) => (
                <li key={x.role} className="relative">
                  <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-brand ring-4 ring-blush" />
                  <h3 className="font-bold">{x.role}</h3>
                  <p className="text-sm font-semibold text-brand">
                    {x.org} · {x.period}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-body">{x.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="mt-9 flex items-center gap-2 font-bold">
              <Icon name="code" className="size-4 text-brand" /> Tools
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium shadow-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold">Skills</h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {coreSkills.map((s) => (
                <li key={s} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium shadow-sm">
                  <Icon name="check" className="size-4 shrink-0 text-brand" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold">Certifications</h2>
            <ul className="mt-5 space-y-3">
              {certifications.map((c) => (
                <li key={c.title} className="flex gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
                  <Icon name="award" className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div className="text-sm">
                    <p className="font-semibold">{c.title}</p>
                    <p className="text-muted">
                      {c.issuer} · {c.date}
                    </p>
                    {c.image && (
                      <button
                        type="button"
                        onClick={() => setOpen({ title: c.title, subtitle: `${c.issuer} · ${c.date}`, images: [c.image!] })}
                        className="mt-1 inline-flex cursor-pointer items-center gap-1 font-semibold text-brand hover:underline"
                      >
                        View certificate <Icon name="eye" className="size-3.5" />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold">Memberships</h2>
            <ul className="mt-5 space-y-3">
              {memberships.map((m) => (
                <li key={m.org} className="flex gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
                  <Icon name="users" className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div className="text-sm">
                    <p className="font-semibold">{m.org}</p>
                    <p className="text-muted">
                      {m.title}
                      {m.date && ` · ${m.date}`}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </>
  )
}
