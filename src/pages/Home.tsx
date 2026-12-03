import { projects } from '../data/projects'
import { processSteps, site, skills } from '../data/site'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { Button, Container, Eyebrow, Highlight, Pill } from '../components/ui'

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid items-center gap-12 py-14 md:grid-cols-[1.35fr_1fr] md:py-24">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              {site.availableForWork && <Pill>Open to new opportunities</Pill>}
              <span className="text-sm font-medium text-muted">
                {site.name} · {site.role}
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl">
              <Highlight text={site.headline} />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/#work">See my work</Button>
              <Button href={`mailto:${site.email}`} variant="ghost" icon="mail">
                Get in touch
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
            <div className="absolute -inset-8 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
            <img
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              className="relative aspect-[5/6] w-full rounded-[2rem] object-cover shadow-2xl shadow-brand/20"
            />
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-ink/10">
              <p className="text-xs text-muted">Based in</p>
              <p className="text-sm font-bold">{site.location}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-16 border-t border-line">
        <Container className="py-16 md:py-24">
          <Eyebrow>Selected Work</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
            Every project starts with a <em className="font-serif font-normal italic text-brand">problem</em>.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-body">
            Each case study walks through the problem, who it affects, how I worked through it and what I designed.
          </p>

          <div className="mt-14 space-y-10 md:space-y-16">
            {projects.map((p, i) => (
              <article key={p.slug} className="group grid items-center gap-8 md:grid-cols-2 md:gap-14">
                <Link
                  to={`/projects/${p.slug}`}
                  className={`block overflow-hidden rounded-3xl p-5 sm:p-8 ${p.tint} ${i % 2 === 1 ? 'md:order-2' : ''}`}
                  aria-label={`${p.name} case study`}
                >
                  <img
                    src={p.image}
                    alt={`${p.name} design`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="aspect-[16/11] w-full rounded-xl object-cover object-left-top shadow-2xl shadow-ink/15 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-serif text-2xl text-brand italic">0{i + 1}</span>
                    <span className="font-semibold uppercase tracking-wider text-muted">{p.category}</span>
                    {p.status && (
                      <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-dark">
                        {p.status}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight">
                    <Link to={`/projects/${p.slug}`} className="hover:text-brand">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-brand">The problem</p>
                  <p className="mt-2 text-lg leading-relaxed text-body">{p.problemShort}</p>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="mt-6 inline-flex items-center gap-2 border-b-2 border-brand pb-1 font-semibold text-ink transition-colors hover:text-brand"
                  >
                    Read the case study <Icon name="arrowRight" className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button to="/projects" variant="ghost">
              More design work
            </Button>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-ink text-white">
        <Container className="py-16 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">How I work</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
            From the first question to a <em className="font-serif font-normal italic text-brand">live</em> product.
          </h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.title} className="bg-ink p-7">
                <span className="font-serif text-4xl text-brand italic">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-16">
        <Container className="grid gap-12 py-16 md:grid-cols-[1fr_1.1fr] md:py-24">
          <div>
            <Eyebrow>About me</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              A designer who <em className="font-serif font-normal italic text-brand">builds</em>.
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-body">
              {site.about.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <div className="mt-7">
              <Button to="/projects#experience" variant="ghost">
                Experience & certifications
              </Button>
            </div>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.title} className="rounded-3xl bg-blush p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-white text-brand shadow-sm">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-body">{s.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
