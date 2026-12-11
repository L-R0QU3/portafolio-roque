import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Moon, Sun, ArrowUpRight, ArrowRight, ArrowDown, MessageCircle, Server, Network, Database, Workflow, Code2, Award, GraduationCap, Monitor, Cloud, UserRound, CheckCircle2, Rocket, ExternalLink } from 'lucide-react'
import { profile, stack, extra, experience, certs, education, statusLabel, t, t3, type Lang, type Tech } from './data'
import { loadProjects, primaryImage, seedRecords, type ProjectRecord } from './lib/projects'
import ProjectModal, { Placeholder } from './ProjectModal'
import AboutModal from './AboutModal'
import ContactForm from './ContactForm'

const fallbackIcons: Record<string, typeof Server> = { Render: Server, 'REST APIs': Network, SQL: Database, 'CI/CD': Workflow }
const palette = ['var(--accent)', 'var(--indigo)', 'var(--coral)', 'var(--sky)']
const pillarIcons = [Monitor, Server, Database, Cloud]
const techCount = stack.reduce((n, g) => n + g.items.length, 0)
const CORE = ['React', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker']
const coreTech = CORE.map((n) => stack.flatMap((g) => g.items).find((it) => it.name === n)).filter((x): x is Tech => !!x)
const heroText = {
  es: { cta: 'Ver proyectos', stack: 'Stack principal', all: 'Ver todo', open: 'Abierto a', openText: 'Rol Full Stack · Remoto · Chile (GMT-3)', edu: 'Técnico AIEP · Ingeniería en Informática (confirmada)' },
  en: { cta: 'View projects', stack: 'Core stack', all: 'See all', open: 'Open to', openText: 'Full Stack role · Remote · Chile (GMT-3)', edu: 'AIEP Technician · Computer Engineering (confirmed)' },
}
const AVATAR_SOURCES = ['/avatar.jpg', '/avatar.jpeg', '/avatar.png', '/avatar.webp', 'https://i.postimg.cc/2jHD44q4/roque.jpg']

function TechIcon({ tech, size = 22 }: { tech: Tech; size?: number }) {
  const Fallback = fallbackIcons[tech.name] ?? Code2
  return tech.icon
    ? <i className={`${tech.icon} ${tech.mono ? '' : 'colored'} leading-none`} style={{ fontSize: size }} aria-hidden />
    : <Fallback size={size - 2} className="accent" aria-hidden />
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

function Head({ chip, children, right }: { chip: string; children: ReactNode; right?: ReactNode }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <span className="chip">{chip}</span>
        <h2 className="display mt-4 text-4xl leading-tight sm:text-5xl">{children}</h2>
      </div>
      {right}
    </Reveal>
  )
}

function Hl({ children }: { children: ReactNode }) { return <span className="accent">{children}</span> }

function Photo() {
  const [i, setI] = useState(0)
  return (
    <div className="h-full w-full overflow-hidden rounded-[1.1rem]" style={{ background: 'var(--card)' }}>
      {i < AVATAR_SOURCES.length
        ? <img src={AVATAR_SOURCES[i]} alt={profile.name} onError={() => setI(i + 1)} className="h-full w-full object-cover" />
        : <div className="display flex h-full items-center justify-center text-7xl accent">RØ</div>}
    </div>
  )
}

/** Celda del bento del Hero. */
function Tile({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-3xl ${className}`} style={{ background: 'color-mix(in srgb, var(--card) 88%, transparent)' }}>
      {children}
    </motion.div>
  )
}

function TechTags({ items, max = 99 }: { items: string[]; max?: number }) {
  const shown = items.slice(0, max)
  const rest = items.length - shown.length
  return (
    <ul className="flex flex-wrap gap-2">
      {shown.map((n) => <li key={n} className="mono rounded-full border px-2.5 py-1 text-[11px] rule">{n}</li>)}
      {rest > 0 && <li className="mono muted rounded-full border px-2.5 py-1 text-[11px] rule">+{rest}</li>}
    </ul>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || (navigator.language.startsWith('en') ? 'en' : 'es'))
  const [dark, setDark] = useState(() => localStorage.getItem('theme-v3') !== 'light')
  const [projects, setProjects] = useState<ProjectRecord[]>(seedRecords)
  const [selected, setSelected] = useState<ProjectRecord | null>(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const tx = t[lang]; const ux = t3[lang]; const hx = heroText[lang]
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => { loadProjects().then(setProjects) }, [])
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('theme-v3', dark ? 'dark' : 'light') }, [dark])
  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem('lang', lang) }, [lang])

  const nav = Object.entries(ux.nav)
  const more = lang === 'es' ? 'Ver más' : 'View more'
  const pending = lang === 'es' ? 'Capturas pendientes' : 'Screenshots pending'
  const featured = projects.find((p) => p.featured) ?? projects[0]
  const rest = projects.filter((p) => p !== featured)

  const stackGroups = [
    ...stack.map((g) => ({ name: g.group[lang], items: g.items })),
    { name: tx.extraTitle, items: extra }
  ]

  return (
    <>
      <motion.div style={{ scaleX: progress, background: 'var(--accent)' }} className="fixed inset-x-0 top-0 z-[65] h-0.5 origin-left" />

      <header className="sticky top-0 z-40 border-b backdrop-blur-xl rule" style={{ background: 'color-mix(in srgb, var(--bg) 82%, transparent)' }}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#top" className="display text-2xl leading-none tracking-tight" aria-label="RØQUE">R<span className="accent">Ø</span>QUE</a>
          <nav className="hidden gap-7 lg:flex">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="group relative text-[13px] font-semibold uppercase tracking-wide muted transition-colors hover:text-[var(--ink)]">
                {label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded transition-all duration-300 group-hover:w-full" style={{ background: 'var(--accent)' }} />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="btn btn-sm" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={tx.lang}>{lang === 'es' ? 'EN' : 'ES'}</button>
            <button className="btn btn-sm !px-0 w-9" onClick={() => setDark(!dark)} aria-label={tx.theme}>{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
            <a href="#contact" className="btn btn-solid btn-sm hidden sm:inline-flex">{ux.cta}</a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO — bento: todo lo importante en la primera pantalla */}
        <div className="tech-bg relative overflow-hidden">
          <div className="relative z-10 mx-auto grid max-w-6xl gap-4 px-6 pb-14 pt-8 lg:grid-cols-4 lg:grid-rows-[minmax(185px,1fr)_minmax(185px,1fr)_auto]">
            {/* Intro */}
            <Tile className="flex flex-col justify-between gap-7 p-7 sm:p-8 lg:col-span-2 lg:row-span-2" delay={0}>
              <div>
                <p className="muted flex items-center gap-2 text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: 'var(--accent)' }} />
                    <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />
                  </span>
                  {ux.avail}
                </p>
                <h1 className="display mt-5 text-4xl leading-[1.04] sm:text-5xl xl:text-[3.5rem]">{ux.h1a}<br /><Hl>{ux.h1b}</Hl></h1>
                <p className="muted mt-4 max-w-lg text-[15px] leading-relaxed">{ux.sub}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn btn-solid">{hx.cta} <ArrowDown size={16} /></a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn !px-0 w-11" aria-label="GitHub"><i className="devicon-github-original text-lg" aria-hidden /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn !px-0 w-11" aria-label="LinkedIn"><i className="devicon-linkedin-plain text-lg" aria-hidden /></a>
              </div>
            </Tile>

            {/* Foto */}
            <Tile className="order-3 aspect-[4/3] overflow-hidden p-2 lg:order-none lg:row-span-2 lg:aspect-auto" delay={0.05}>
              <Photo />
            </Tile>

            {/* Proyecto destacado */}
            {featured && (
              <Tile className="group order-2 overflow-hidden lg:order-none" delay={0.1}>
                <button onClick={() => setSelected(featured)} className="relative block h-full min-h-[180px] w-full text-left" aria-label={`${more}: ${featured.title}`}>
                  <div className="absolute inset-0">
                    {primaryImage(featured)
                      ? <img src={primaryImage(featured)} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      : <Placeholder title={featured.title} label="" />}
                  </div>
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,9,12,.92), rgba(8,9,12,.1) 65%)' }} />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
                    <div className="min-w-0">
                      <p className="mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>{ux.featured}</p>
                      <p className="display mt-1 truncate text-lg">{featured.title}</p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}><ArrowUpRight size={16} /></span>
                  </div>
                </button>
              </Tile>
            )}

            {/* Stack principal */}
            <Tile className="order-4 flex flex-col p-5 lg:order-none" delay={0.15}>
              <div className="flex items-center justify-between">
                <p className="mono muted text-[11px] uppercase tracking-widest">{hx.stack}</p>
                <a href="#stack" className="muted text-xs font-semibold transition-colors hover:text-[var(--ink)]">{hx.all} →</a>
              </div>
              <ul className="mt-4 grid flex-1 grid-cols-5 place-items-center gap-y-3">
                {coreTech.map((it) => <li key={it.name} title={it.name}><TechIcon tech={it} size={26} /></li>)}
              </ul>
            </Tile>

            {/* Cifras */}
            <Tile className="order-5 grid grid-cols-3 divide-x p-0 lg:order-none lg:col-span-2 rule" delay={0.2}>
              {[[`${techCount}+`, ux.stats[0]], [String(projects.length), ux.stats[1]], [String(certs.length), ux.stats[2]]].map(([n, l]) => (
                <div key={l} className="p-5 rule">
                  <p className="display accent text-3xl">{n}</p>
                  <p className="muted mt-1 text-xs leading-snug">{l}</p>
                </div>
              ))}
            </Tile>

            {/* Abierto a / Formación */}
            <Tile className="order-6 flex flex-wrap items-center justify-between gap-4 p-5 lg:order-none lg:col-span-2" delay={0.25}>
              <div className="min-w-0">
                <p className="mono muted text-[11px] uppercase tracking-widest">{hx.open}</p>
                <p className="mt-1 font-bold">{hx.openText}</p>
                <p className="muted mt-1 flex items-center gap-1.5 text-xs"><GraduationCap size={14} className="accent" /> {hx.edu}</p>
              </div>
              <a href="#contact" className="btn btn-solid btn-sm">{ux.cta} <ArrowRight size={14} /></a>
            </Tile>
          </div>
        </div>

        {/* PROJECTS — primero, es lo que el reclutador quiere ver */}
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
          <Head chip={ux.workChip}>{ux.workTitle}</Head>
          <p className="muted mt-3 max-w-2xl text-sm">{tx.projectsSub}</p>

          {featured && (
            <Reveal className="mt-10">
              <div className="glass grid overflow-hidden rounded-3xl lg:grid-cols-[1.15fr_1fr]" style={{ background: 'var(--card)', borderColor: 'color-mix(in srgb, var(--accent) 40%, var(--line))' }}>
                <button onClick={() => setSelected(featured)} className="group block aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[340px]" aria-label={`${more}: ${featured.title}`}>
                  {primaryImage(featured)
                    ? <img src={primaryImage(featured)} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    : <Placeholder title={featured.title} label={pending} />}
                </button>
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip"><Rocket size={12} className="mr-1.5" />{ux.featured}</span>
                    <span className="mono muted text-xs">{statusLabel[featured.status][lang]}</span>
                  </div>
                  <h3 className="display mt-4 text-3xl leading-tight sm:text-4xl">{featured.title}</h3>
                  <p className="muted mt-3 line-clamp-4 text-[15px] leading-relaxed">{featured.desc[lang]}</p>
                  <div className="mt-5"><TechTags items={featured.tech} max={7} /></div>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <button onClick={() => setSelected(featured)} className="btn btn-solid">{more} <ArrowUpRight size={16} /></button>
                    {featured.live_url && <a href={featured.live_url} target="_blank" rel="noreferrer" className="btn"><ExternalLink size={16} /> Demo</a>}
                    {featured.repo_url && <a href={featured.repo_url} target="_blank" rel="noreferrer" className="btn !px-0 w-11" aria-label="GitHub"><i className="devicon-github-original text-lg" aria-hidden /></a>}
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {rest.map((p, i) => {
              const thumb = primaryImage(p)
              return (
                <Reveal key={p.id} delay={(i % 2) * 0.06} className="h-full">
                  <motion.button onClick={() => setSelected(p)} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group flex h-full w-full cursor-pointer flex-col rounded-3xl border p-3 text-left rule"
                    style={{ background: 'var(--paper)', color: 'var(--paper-ink)' }} aria-label={`${more}: ${p.title}`}>
                    <div className="aspect-[16/9] overflow-hidden rounded-2xl">
                      {thumb
                        ? <img src={thumb} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        : <Placeholder title={p.title} label={pending} />}
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-3 px-2 pb-2 pt-4">
                      <div className="min-w-0">
                        <p className="display truncate text-xl">{p.title}</p>
                        <p className="mt-0.5 truncate text-xs opacity-60">{statusLabel[p.status][lang]}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1.5 rounded-full py-2 pl-4 pr-2 text-xs font-bold" style={{ background: 'var(--paper-ink)', color: 'var(--paper)' }}>
                        {more}
                        <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}><ArrowUpRight size={14} /></span>
                      </span>
                    </div>
                  </motion.button>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-16 border-y py-24 rule" style={{ background: 'var(--band)' }}>
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[1fr_1.15fr]">
            <Reveal>
              <span className="chip">{ux.aboutChip}</span>
              <h2 className="display mt-4 text-4xl leading-tight sm:text-5xl">
                {ux.aboutPre} <Hl>{ux.aboutAcc}</Hl>
              </h2>
              <div className="muted mt-6 space-y-4 leading-relaxed">{tx.about.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => setAboutOpen(true)} className="btn"><UserRound size={16} /> {ux.moreBtn}</button>
                <a href="#contact" className="btn btn-solid">{ux.aboutBtn} <ArrowRight size={16} /></a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="mono muted text-xs uppercase tracking-widest">{tx.pillarsTitle}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {tx.pillars.map((p, i) => {
                  const Icon = pillarIcons[i]
                  return (
                    <motion.li key={p.title} whileHover={{ y: -4 }} className="glass rounded-2xl p-5" style={{ background: 'var(--card)' }}>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: palette[i], color: '#0a0b0e' }}><Icon size={20} /></span>
                      <p className="display mt-4 text-base">{p.title}</p>
                      <p className="muted mt-2 text-sm leading-relaxed">{p.desc}</p>
                    </motion.li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
          <Head chip={ux.stackChip}>{tx.stackTitle}</Head>
          <p className="muted mt-3 max-w-2xl text-sm">{tx.stackSub}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {stackGroups.map((g, gi) => {
              const isLastOdd = stackGroups.length % 2 !== 0 && gi === stackGroups.length - 1
              return (
                <Reveal key={g.name} delay={(gi % 2) * 0.06} className={isLastOdd ? 'md:col-span-2' : ''}>
                  <div className="glass h-full rounded-3xl p-6" style={{ background: 'var(--card)' }}>
                    <h3 className="display text-lg">{g.name}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {g.items.map((it) => (
                        <motion.li key={it.name} whileHover={{ y: -3 }} className="glass flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold"><TechIcon tech={it} />{it.name}</motion.li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-16 border-y py-24 rule" style={{ background: 'var(--band)' }}>
          <div className="mx-auto max-w-6xl px-6">
            <Head chip={ux.expChip}>{tx.expTitle}</Head>
            <div className="mt-10 space-y-4">
              {experience.map((e) => (
                <Reveal key={e.org + e.period}>
                  <div className="glass grid gap-4 rounded-3xl p-6 sm:p-7 md:grid-cols-[200px_1fr]" style={{ background: 'var(--card)' }}>
                    <div>
                      <p className="display accent text-xl">{e.period}</p>
                      <p className="muted mt-1 text-xs font-semibold">{e.org}</p>
                    </div>
                    <div>
                      <h3 className="display text-lg leading-snug">{e.role[lang]}</h3>
                      <ul className="muted mt-3 space-y-1.5 text-[15px] leading-relaxed">
                        {e.points[lang].map((pt) => <li key={pt} className="flex gap-3"><span className="accent">•</span><span>{pt}</span></li>)}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION — bento: todo con el mismo peso visual */}
        <section id="education" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
          <Head chip={ux.eduChip}>{ux.eduTitle}</Head>

          <div className="mt-10 grid gap-5 lg:grid-cols-5">
            {/* Título técnico + certificaciones de la carrera */}
            <Reveal className="lg:col-span-3">
              <div className="glass h-full rounded-3xl p-7 sm:p-9" style={{ background: 'var(--card)' }}>
                <div className="flex items-start justify-between gap-4">
                  <span className="chip">{education.inst} · {education.period}</span>
                  <GraduationCap className="accent shrink-0" size={30} />
                </div>
                <h3 className="display mt-5 text-2xl leading-tight sm:text-3xl">{education.degree[lang]}</h3>
                <p className="muted mt-4 text-[15px] leading-relaxed">{education.profile[lang]}</p>

                <h4 className="mono muted mt-8 text-xs uppercase tracking-widest">{ux.aiepCerts}</h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {education.certs.map((c, i) => (
                    <li key={c.name.es} className="flex gap-3 rounded-2xl border p-4 rule" style={{ background: 'var(--bg)' }}>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: palette[i], color: '#0a0b0e' }}><Award size={18} /></span>
                      <div>
                        <p className="text-sm font-bold leading-snug">{c.name[lang]}</p>
                        <p className="muted mt-1 text-xs leading-relaxed">{c.desc[lang]}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="flex flex-col gap-5 lg:col-span-2">
              {/* Ingeniería */}
              <Reveal delay={0.06}>
                <div className="relative overflow-hidden rounded-3xl border p-7 rule"
                  style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--accent) 20%, var(--card)), var(--card) 70%)', borderColor: 'color-mix(in srgb, var(--accent) 45%, var(--line))' }}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="chip"><CheckCircle2 size={12} className="mr-1.5" />{education.next.tag[lang]}</span>
                    <span className="mono muted text-xs">{education.inst}</span>
                  </div>
                  <h3 className="display mt-5 text-2xl leading-tight">{education.next.title[lang]}</h3>
                  <p className="muted mt-2 text-sm leading-relaxed">{education.next.text[lang]}</p>
                </div>
              </Reveal>

              {/* Certificaciones profesionales */}
              <Reveal delay={0.12} className="flex-1">
                <div className="glass h-full rounded-3xl p-7" style={{ background: 'var(--card)' }}>
                  <h4 className="mono muted text-xs uppercase tracking-widest">{ux.onlineCerts}</h4>
                  <ul className="mt-4 space-y-3">
                    {certs.map((c, i) => (
                      <li key={c.name} className="flex items-center gap-3 rounded-2xl border p-4 rule" style={{ background: 'var(--bg)' }}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: palette[(i + 1) % palette.length], color: '#0a0b0e' }}><Award size={18} /></span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold leading-snug">{c.name}</p>
                          <p className="muted mt-0.5 text-xs">{c.org} · {c.year}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-16 px-6 pb-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border p-8 sm:p-14 rule" style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--indigo) 22%, var(--card)), var(--card) 60%)' }}>
              <div className="relative grid items-center gap-12 lg:grid-cols-2">
                <div>
                  <span className="chip">{ux.contactChip}</span>
                  <h2 className="display mt-5 text-5xl leading-tight sm:text-6xl">{ux.ctaA} <Hl>{ux.ctaB}</Hl></h2>
                  <p className="muted mt-5 max-w-md">{tx.contactSub}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(ux.waMsg)}`} target="_blank" rel="noreferrer" className="btn" style={{ background: '#25D366', color: '#06210f', borderColor: 'transparent' }}>
                      <MessageCircle size={18} /> {ux.wa}
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn" style={{ background: '#0A66C2', color: '#ffffff', borderColor: 'transparent' }}>
                      <i className="devicon-linkedin-plain text-[17px] leading-none" aria-hidden /> {ux.linkedin}
                    </a>
                  </div>
                </div>
                <ContactForm lang={lang} />
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="muted border-t py-6 text-center text-xs rule">
        <div className="mb-3 flex items-center justify-center gap-4 text-lg">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-[var(--ink)]"><i className="devicon-github-original" aria-hidden /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-[#0A66C2]"><i className="devicon-linkedin-plain" aria-hidden /></a>
        </div>
        © {new Date().getFullYear()} {profile.name} · {tx.footer}
      </footer>

      <AnimatePresence>
        {selected && <ProjectModal key="project" project={selected} lang={lang} onClose={() => setSelected(null)} />}
        {aboutOpen && <AboutModal key="about" lang={lang} onClose={() => setAboutOpen(false)} />}
      </AnimatePresence>
    </>
  )
}
