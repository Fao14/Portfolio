import { projects } from '../data/projects'
import { heroFacts, processSteps, site, skills } from '../data/site'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { Button, Container, Highlight, Laptop } from '../components/ui'

export function Home() {
  return (
    <>
      {/* Hero: a big statement on dark, with a facts row underneath (Behance-style) */}
      <section className="bg-ink text-white">
        <Container className="pt-16 pb-14 md:pt-24 md:pb-20">
          <div className="flex items-center gap-3">
            <img src={site.photo} alt="" className="size-11 rounded-full object-cover ring-2 ring-brand" />
            <div className="text-sm">
              <p className="font-semibold">{site.name}</p>
              {site.availableForWork && (
                <p className="flex items-center gap-1.5 text-white/60">
                  <span className="size-2 rounded-full bg-emerald-400" /> Open to new opportunities
                </p>
              )}
            </div>
          </div>

          <h1 className="mt-10 max-w-5xl text-5xl leading-[0.98] font-extrabold tracking-tight text-balance sm:text-7xl lg:text-8xl">
            <Highlight text={site.headline} />
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">{site.intro}</p>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-8 md:grid-cols-4">
            {heroFacts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">{f.label}</dt>
                <dd className="mt-1.5 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/#work">See the case studies</Button>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              <Icon name="mail" className="size-4" /> Get in touch
            </a>
          </div>
        </Container>
      </section>

      {/* Work: each project gets its own colour world, a laptop mockup and a one-line hook */}
      <section id="work" className="scroll-mt-16">
        <Container className="py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              Selected <em className="font-serif font-normal text-brand italic">work</em>
            </h2>
            <p className="max-w-sm text-body">
              Each case study covers the problem, the people it affects, my process and the final design.
            </p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.slug} className="group">
                <Link
                  to={`/projects/${p.slug}`}
                  className={`relative flex aspect-[4/3.4] flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-9 ${p.cover.bg}`}
                  aria-label={`${p.name} case study`}
                >
                  <Laptop
                    src={p.image}
                    alt={`${p.name} design`}
                    className="mx-auto w-[86%] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
                  />
                  <p className={`mt-6 text-center text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl ${p.cover.text}`}>
                    {p.hook}
                  </p>
                </Link>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold">
                      <Link to={`/projects/${p.slug}`} className="hover:text-brand">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {p.category}
                      {p.status && ` · ${p.status}`}
                    </p>
                  </div>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                    aria-label={`Read the ${p.name} case study`}
                  >
                    <Icon name="arrowUpRight" className="size-5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Process: phases with the methods used in each, like a project timeline */}
      <section className="bg-ink text-white">
        <Container className="py-16 md:py-24">
          <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-6xl">
            Design <em className="font-serif font-normal text-brand italic">process</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-white/65">
            The same four phases guide every project, from the first conversation to a live product.
          </p>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            {processSteps.map((s, i) => (
              <li key={s.title} className="lg:px-7 lg:first:pl-0 lg:last:pr-0">
                <span className="font-serif text-5xl text-brand italic">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-bold">{s.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t, j) => (
                    <li
                      key={t}
                      className={`rounded-full px-4 py-2 text-sm font-medium ${
                        (i + j) % 2 === 0 ? 'bg-brand text-white' : 'bg-blush text-ink'
                      }`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-16">
        <Container className="py-16 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <img
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-brand/15"
            />
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">About me</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                A designer who <em className="font-serif font-normal text-brand italic">builds</em>.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-body">
                {site.about.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {skills.map((s) => (
                  <li key={s.title} className="flex items-center gap-3 rounded-2xl bg-blush px-4 py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-brand">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <span className="text-sm font-semibold">{s.title}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button to="/projects#experience" variant="ghost">
                  Experience & certifications
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
