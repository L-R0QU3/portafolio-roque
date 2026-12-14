import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Moon, Sun, ArrowUpRight, ArrowRight, ArrowDown, MessageCircle, Server, Network, Database, Workflow, Code2, Award, GraduationCap, Monitor, Cloud, UserRound, Rocket, ExternalLink, FileDown, Menu, X } from 'lucide-react'
import { profile, stack, extra, experience, certs, education, statusLabel, t, t3, type Lang, type Tech } from './data'
import { loadProjects, primaryImage, seedRecords, type ProjectRecord } from './lib/projects'
import ProjectModal, { Placeholder } from './ProjectModal'
import AboutModal from './AboutModal'
import ContactForm from './ContactForm'

const fallbackIcons: Record<string, typeof Server> = { Render: Server, 'REST APIs': Network, SQL: Database, 'CI/CD': Workflow }
const palette = ['var(--accent)', 'var(--indigo)', 'var(--coral)', 'var(--sky)']
const pillarIcons = [Monitor, Server, Database, Cloud]
const techCount = stack.reduce((n, g) => n + g.items.length, 0)
const heroText = {
  es: { cta: 'Ver proyectos', cv: 'Descargar CV' },
  en: { cta: 'View projects', cv: 'Download CV' },
}
const AVATAR_SOURCES = ['/roque.webp', '/roque.jpg']
const CV_URL = '/CV-Roque-Desarrollador-Full-Stack.pdf'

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
        <h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">{children}</h2>
      </div>
      {right}
    </Reveal>
  )
}

function Hl({ children }: { children: ReactNode }) { return <span className="accent">{children}</span> }

function Portrait() {
  const [i, setI] = useState(0)
  return (
    <div className="relative mx-auto w-full max-w-[240px]">
      <svg viewBox="0 0 200 200" className="absolute -bottom-10 -left-10 h-44 w-44" fill="none" stroke="var(--accent)" aria-hidden>
        <circle cx="100" cy="100" r="92" strokeWidth="12" strokeDasharray="1.5 4.5" opacity=".6" />
        <circle cx="100" cy="100" r="70" strokeWidth="1" opacity=".5" />
      </svg>
      <div className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem] p-3">
        <div className="h-full w-full overflow-hidden rounded-[1.5rem]" style={{ background: 'var(--card)' }}>
          {i < AVATAR_SOURCES.length
            ? <img src={AVATAR_SOURCES[i]} alt={profile.name} onError={() => setI(i + 1)} className="h-full w-full object-cover" style={{ objectPosition: '58% 30%' }} />
            : <div className="display flex h-full items-center justify-center text-7xl accent">RØ</div>}
        </div>
      </div>
    </div>
  )
}

/** Celda del bento del Hero. */
function Tile({ children, className = '', delay = 0, id }: { children: ReactNode; className?: string; delay?: number; id?: string }) {
  return (
    <motion.div id={id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-3xl ${className}`} style={{ background: 'color-mix(in srgb, var(--card) 88%, transparent)' }}>
      {children}
    </motion.div>
  )
}

/** Toma las primeras tecnologías que caben en una línea de la tarjeta (~30 caracteres). */
function fitTags(items: string[], budget = 30) {
  const out: string[] = []
  let used = 0
  for (const n of items) {
    if (out.length && used + n.length > budget) break
    out.push(n); used += n.length + 3
  }
  return out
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
  const [menuOpen, setMenuOpen] = useState(false)

  /** Cierra el menú móvil y luego baja a la sección (si se hace a la vez, el cierre cancela el scroll). */
  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setMenuOpen(false)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    }, 240)
  }

  // Menú móvil: se cierra con Escape y al pasar a escritorio
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey); mq.addEventListener('change', onMq)
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq) }
  }, [menuOpen])
  const tx = t[lang]; const ux = t3[lang]; const hx = heroText[lang]
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => { loadProjects().then(setProjects) }, [])

  // Resalta en el menú la sección visible
  const [active, setActive] = useState('')
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ;['top', ...Object.keys(t3.es.nav)].forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])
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
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                className={`group relative text-[13px] font-semibold uppercase tracking-wide transition-colors hover:text-[var(--ink)] ${active === id ? '' : 'muted'}`}>
                {label}
                <span className={`absolute -bottom-1.5 left-0 h-0.5 rounded transition-all duration-300 group-hover:w-full ${active === id ? 'w-full' : 'w-0'}`} style={{ background: 'var(--accent)' }} />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="btn btn-sm" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={tx.lang}>{lang === 'es' ? 'EN' : 'ES'}</button>
            <button className="btn btn-sm !px-0 w-9" onClick={() => setDark(!dark)} aria-label={tx.theme}>{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
            <a href="#contact" className="btn btn-solid btn-sm hidden sm:inline-flex">{ux.cta}</a>
            <button className="btn btn-sm !px-0 w-9 lg:hidden" onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu')}
              aria-expanded={menuOpen} aria-controls="mobile-menu">
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav id="mobile-menu" className="border-t lg:hidden rule" style={{ background: 'var(--bg)' }}
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}>
              <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3">
                {nav.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={(e) => goTo(e, id)} aria-current={active === id ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-semibold transition-colors ${active === id ? 'accent' : ''}`}
                      style={active === id ? { background: 'color-mix(in srgb, var(--accent) 10%, transparent)' } : undefined}>
                      {label}<ArrowRight size={16} className="muted" />
                    </a>
                  </li>
                ))}
                <li className="mt-2 border-t pt-3 rule">
                  <a href="#contact" onClick={(e) => goTo(e, 'contact')} className="btn btn-solid w-full">{ux.cta}</a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        {/* HERO — bento: todo lo importante en la primera pantalla */}
        <div className="tech-bg relative overflow-hidden">
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 content-center gap-4 px-6 py-8 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-4 lg:grid-rows-[auto_auto]">
            {/* Intro */}
            <Tile className="flex flex-col justify-between gap-7 p-7 sm:p-8 lg:col-span-2 lg:col-start-1 lg:row-start-1" delay={0}>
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
                <a href={CV_URL} download className="btn"><FileDown size={16} /> {hx.cv}</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn !px-0 w-11" aria-label="GitHub"><i className="devicon-github-original text-lg" aria-hidden /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn !px-0 w-11" aria-label="LinkedIn"><i className="devicon-linkedin-plain text-lg" aria-hidden /></a>
              </div>
            </Tile>

            {/* Stack técnico completo */}
            <Tile className="flex scroll-mt-20 flex-col p-5 sm:p-6 lg:col-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-1" delay={0.08} id="stack">
              <h2 className="display text-lg">{tx.stackTitle}</h2>
              <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                {stackGroups.map((g) => (
                  <div key={g.name}>
                    <p className="mono muted mb-2 text-[10px] uppercase tracking-widest">{g.name}</p>
                    <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {g.items.map((it) => (
                        <li key={it.name} className="flex min-w-0 items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11.5px] font-semibold rule" style={{ background: 'var(--bg)' }}>
                          <TechIcon tech={it} size={15} /><span className="truncate">{it.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Tile>

            {/* Cifras */}
            <Tile className="grid grid-cols-3 divide-x p-0 lg:col-span-2 lg:col-start-1 lg:row-start-2 rule" delay={0.2}>
              {[[`${techCount}+`, ux.stats[0]], [String(projects.length), ux.stats[1]], [String(certs.length), ux.stats[2]]].map(([n, l]) => (
                <div key={l} className="p-5 rule">
                  <p className="display accent text-3xl">{n}</p>
                  <p className="muted mt-1 text-xs leading-snug">{l}</p>
                </div>
              ))}
            </Tile>

          </div>
        </div>

        {/* PROJECTS — primero, es lo que el reclutador quiere ver */}
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-16 lg:py-14">
          <Head chip={ux.workChip}>{ux.workTitle}</Head>
          <p className="muted mt-3 max-w-2xl text-sm">{tx.projectsSub}</p>

          {featured && (
            <Reveal className="mt-8">
              <div className="glass grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-[1.15fr_1fr]" style={{ background: 'var(--card)', borderColor: 'color-mix(in srgb, var(--accent) 40%, var(--line))' }}>
                <button onClick={() => setSelected(featured)} className="group relative block aspect-[16/10] w-full min-w-0 overflow-hidden lg:aspect-auto lg:min-h-[250px]" aria-label={`${more}: ${featured.title}`}>
                  {primaryImage(featured)
                    ? <img src={primaryImage(featured)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    : <Placeholder title={featured.title} label={pending} />}
                </button>
                <div className="flex flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip"><Rocket size={12} className="mr-1.5" />{ux.featured}</span>
                    <span className="mono muted text-xs">{statusLabel[featured.status][lang]}</span>
                  </div>
                  <h3 className="display mt-3 text-2xl leading-tight sm:text-3xl">{featured.title}</h3>
                  <p className="muted mt-2 line-clamp-3 text-sm leading-relaxed">{featured.desc[lang]}</p>
                  <div className="mt-4"><TechTags items={featured.tech} max={7} /></div>
                  <div className="mt-auto flex flex-wrap gap-3 pt-5">
                    <button onClick={() => setSelected(featured)} className="btn btn-solid">{more} <ArrowUpRight size={16} /></button>
                    {featured.live_url && <a href={featured.live_url} target="_blank" rel="noreferrer" className="btn"><ExternalLink size={16} /> Demo</a>}
                    {featured.repo_url && <a href={featured.repo_url} target="_blank" rel="noreferrer" className="btn !px-0 w-11" aria-label="GitHub"><i className="devicon-github-original text-lg" aria-hidden /></a>}
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          <div className={`mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 ${rest.length % 3 === 0 || rest.length > 4 ? 'lg:grid-cols-3' : ''}`}>
            {rest.map((p, i) => {
              const thumb = primaryImage(p)
              return (
                <Reveal key={p.id} delay={(i % 2) * 0.06} className="h-full min-w-0">
                  <motion.button onClick={() => setSelected(p)} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group flex h-full w-full min-w-0 cursor-pointer flex-col rounded-3xl border p-3 text-left rule"
                    style={{ background: 'var(--paper)', color: 'var(--paper-ink)' }} aria-label={`${more}: ${p.title}`}>
                    <div className="relative aspect-[16/9] w-full min-w-0 overflow-hidden rounded-2xl">
                      {thumb
                        ? <img src={thumb} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        : <Placeholder title={p.title} label={pending} />}
                    </div>
                    <ul className="mt-3 flex flex-wrap items-center gap-1.5 px-2">
                      {fitTags(p.tech).map((n) => (
                        <li key={n} className="mono whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px]" style={{ border: '1px solid color-mix(in srgb, var(--paper-ink) 18%, transparent)' }}>{n}</li>
                      ))}
                      {p.tech.length > fitTags(p.tech).length && <li className="mono rounded-full px-1 py-0.5 text-[10.5px] opacity-60">+{p.tech.length - fitTags(p.tech).length}</li>}
                    </ul>
                    <div className="mt-auto flex items-end justify-between gap-3 px-2 pb-1 pt-3">
                      <div className="min-w-0">
                        <p className="display line-clamp-2 text-lg leading-snug">{p.title}</p>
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
        <section id="about" className="scroll-mt-16 border-y py-16 lg:py-14 rule" style={{ background: 'var(--band)' }}>
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[0.7fr_1.3fr]">
              <Reveal><Portrait /></Reveal>
              <Reveal delay={0.1}>
                <span className="chip">{ux.aboutChip}</span>
                <h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">
                  {ux.aboutPre} <Hl>{ux.aboutAcc}</Hl>
                </h2>
                <div className="muted mt-5 space-y-3 text-[15px] leading-relaxed">{tx.about.map((p) => <p key={p}>{p}</p>)}</div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => setAboutOpen(true)} className="btn"><UserRound size={16} /> {ux.moreBtn}</button>
                  <a href="#contact" className="btn btn-solid">{ux.aboutBtn} <ArrowRight size={16} /></a>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-10">
              <h3 className="mono muted text-xs uppercase tracking-widest">{tx.pillarsTitle}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {tx.pillars.map((p, i) => {
                  const Icon = pillarIcons[i]
                  return (
                    <motion.li key={p.title} whileHover={{ y: -4 }} className="glass rounded-2xl p-4" style={{ background: 'var(--card)' }}>
                      <span className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: palette[i], color: '#0a0b0e' }}><Icon size={18} /></span><span className="display text-base">{p.title}</span></span>
                      <p className="muted mt-3 text-[13px] leading-relaxed">{p.desc}</p>
                    </motion.li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-16 border-y py-16 lg:py-14 rule" style={{ background: 'var(--band)' }}>
          <div className="mx-auto max-w-6xl px-6">
            <Head chip={ux.expChip}>{tx.expTitle}</Head>
            <div className="mt-8 space-y-3">
              {experience.map((e) => (
                <Reveal key={e.org + e.period}>
                  <div className="glass grid gap-3 rounded-3xl p-5 sm:p-6 md:grid-cols-[200px_1fr]" style={{ background: 'var(--card)' }}>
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
        <section id="education" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-16 lg:py-14">
          <Head chip={ux.eduChip}>{ux.eduTitle}</Head>

          <div className="mt-8 grid gap-5 lg:grid-cols-5">
            {/* Título técnico + certificaciones de la carrera */}
            <Reveal className="lg:col-span-3">
              <div className="glass h-full rounded-3xl p-6 sm:p-7" style={{ background: 'var(--card)' }}>
                <div className="flex items-start justify-between gap-4">
                  <span className="chip">{education.inst} · {education.period}</span>
                  <GraduationCap className="accent shrink-0" size={30} />
                </div>
                <h3 className="display mt-4 text-xl leading-tight sm:text-2xl">{education.degree[lang]}</h3>
                <p className="muted mt-3 text-sm leading-relaxed">{education.profile[lang]}</p>

                <h4 className="mono muted mt-6 text-xs uppercase tracking-widest">{ux.aiepCerts}</h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {education.certs.map((c, i) => (
                    <li key={c.name.es} className="flex gap-3 rounded-xl border p-3 rule" style={{ background: 'var(--bg)' }}>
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
                <div className="relative overflow-hidden rounded-3xl border p-6 rule"
                  style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--accent) 20%, var(--card)), var(--card) 70%)', borderColor: 'color-mix(in srgb, var(--accent) 45%, var(--line))' }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="chip whitespace-nowrap"><GraduationCap size={12} className="mr-1.5" />{education.next.tag[lang]}</span>
                    <span className="mono muted whitespace-nowrap text-xs">{education.inst} · {education.next.period[lang]}</span>
                  </div>
                  <h3 className="display mt-4 text-xl leading-tight">{education.next.title[lang]}</h3>
                  <p className="muted mt-2 text-sm leading-relaxed">{education.next.text[lang]}</p>
                </div>
              </Reveal>

              {/* Certificaciones profesionales */}
              <Reveal delay={0.12} className="flex-1">
                <div className="glass h-full rounded-3xl p-6" style={{ background: 'var(--card)' }}>
                  <h4 className="mono muted text-xs uppercase tracking-widest">{ux.onlineCerts}</h4>
                  <ul className="mt-3 space-y-2.5">
                    {certs.map((c, i) => (
                      <li key={c.name} className="flex items-center gap-3 rounded-xl border p-3 rule" style={{ background: 'var(--bg)' }}>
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
            <div className="relative overflow-hidden rounded-[2rem] border p-8 sm:p-12 rule" style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--indigo) 22%, var(--card)), var(--card) 60%)' }}>
              <div className="relative grid items-center gap-12 lg:grid-cols-2">
                <div>
                  <span className="chip">{ux.contactChip}</span>
                  <h2 className="display mt-4 text-4xl leading-tight sm:text-5xl">{ux.ctaA} <Hl>{ux.ctaB}</Hl></h2>
                  <p className="muted mt-5 max-w-md">{tx.contactSub}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(ux.waMsg)}`} target="_blank" rel="noreferrer" className="btn" style={{ background: '#25D366', color: '#06210f', borderColor: 'transparent' }}>
                      <MessageCircle size={18} /> {ux.wa}
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn" style={{ background: '#0A66C2', color: '#ffffff', borderColor: 'transparent' }}>
                      <i className="devicon-linkedin-plain text-[17px] leading-none" aria-hidden /> {ux.linkedin}
                    </a>
                    <a href={CV_URL} download className="btn"><FileDown size={18} /> {hx.cv}</a>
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
