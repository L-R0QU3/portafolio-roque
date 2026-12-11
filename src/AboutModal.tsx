import { useEffect, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { X, Zap, Timer, ShieldCheck, Users, MessagesSquare, Hourglass, TrendingUp, Sparkles, Target, type LucideIcon } from 'lucide-react'
import { aboutMore, aiTools, type Lang } from './data'

type Item = { title: string; desc: string }

function Block({ title, items, icons, tone }: { title: string; items: Item[]; icons: LucideIcon[]; tone: string }) {
  return (
    <section>
      <h4 className="mono muted text-xs uppercase tracking-widest">{title}</h4>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {items.map((it, i) => {
          const Icon = icons[i] ?? Sparkles
          return (
            <li key={it.title} className="rounded-2xl border p-4 rule" style={{ background: 'var(--card)' }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: `color-mix(in srgb, ${tone} 18%, transparent)`, color: tone }}>
                <Icon size={18} />
              </span>
              <p className="mt-3 text-[15px] font-bold leading-snug">{it.title}</p>
              <p className="muted mt-1 text-sm leading-relaxed">{it.desc}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Note({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl border p-5 rule" style={{ background: 'var(--card)' }}>
      <Icon className="accent mt-0.5 shrink-0" size={20} />
      <div>
        <p className="text-[15px] font-bold">{title}</p>
        <div className="muted mt-1 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

export default function AboutModal({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const tx = aboutMore[lang]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        role="dialog" aria-modal="true" aria-label={tx.title}
        className="hard relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border sm:max-h-[88vh] sm:rounded-3xl rule"
        style={{ background: 'var(--bg)' }}
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex items-center justify-between border-b px-6 py-4 rule">
          <h3 className="display text-2xl">{tx.title}</h3>
          <button onClick={onClose} className="btn btn-sm" aria-label={tx.close}><X size={16} /> {tx.close}</button>
        </div>

        <div className="space-y-8 overflow-y-auto p-6 sm:p-8">
          <p className="max-w-3xl text-[15px] leading-relaxed">{tx.intro}</p>
          <Block title={tx.strengthsTitle} items={tx.strengths} icons={[Zap, Timer, ShieldCheck]} tone="var(--accent-ink)" />
          <Block title={tx.softTitle} items={tx.soft} icons={[Users, MessagesSquare, Hourglass]} tone="var(--sky)" />
          <Block title={tx.growthTitle} items={tx.growth} icons={[TrendingUp, TrendingUp, TrendingUp]} tone="var(--coral)" />
          <div className="grid gap-3 md:grid-cols-2">
            <Note icon={Sparkles} title={tx.aiTitle}>
              <p>{tx.ai}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {aiTools.map((a) => <li key={a} className="mono rounded-full border px-2.5 py-0.5 text-xs rule">{a}</li>)}
              </ul>
            </Note>
            <Note icon={Target} title={tx.lookingTitle}><p>{tx.looking}</p></Note>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
