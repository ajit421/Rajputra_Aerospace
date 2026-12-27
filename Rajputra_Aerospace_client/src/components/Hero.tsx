import type { CSSProperties } from 'react'
import { COMPANY, HERO, STATS } from '../data'
import { Button, Wrap } from './ui'

export function Hero() {
  return (
    <section aria-label="Rajputra Aerospace" className="relative overflow-hidden border-b border-line">
      {/* Computers: the aircraft sits on the right, clear of the headline.
          Phones: it sits above the headline. The photo's edges fade into the page. */}
      <div
        className="absolute left-(--x-sm) top-0 w-[150%] md:left-(--x) md:w-[90%]"
        style={{ '--x': `${75.5 - HERO.focus * 90}%`, '--x-sm': `${50 - HERO.focus * 150}%` } as CSSProperties}
      >
        <img src={HERO.image} alt={HERO.alt} width={1376} height={768} fetchPriority="high" className="w-full" />
        <div
          aria-hidden="true"
          className="absolute -inset-px bg-[linear-gradient(0deg,#0a1018_0%,transparent_45%)] md:bg-[linear-gradient(90deg,#0a1018_0%,rgb(10_16_24/0.75)_18%,transparent_46%),linear-gradient(0deg,#0a1018_0%,transparent_42%)]"
        />
      </div>

      <Wrap className="relative grid gap-7 pb-10 pt-[72vw] md:pt-[clamp(80px,11vw,150px)] sm:pb-16">
        <p className="rise font-mono text-xs font-medium uppercase tracking-[0.2em] text-stream">{COMPANY.tagline}</p>
        <h1
          className="rise font-display text-[clamp(3.6rem,11vw,8.6rem)] font-black uppercase leading-[0.86]"
          style={{ animationDelay: '0.08s' }}
        >
          Rajputra
          <br />
          <span className="text-copper">Aerospace</span>
        </h1>
        <p className="rise max-w-[24ch] text-[clamp(1.4rem,2.8vw,2rem)] font-medium leading-tight text-balance" style={{ animationDelay: '0.12s' }}>
          {COMPANY.mission}
        </p>
        <p className="rise max-w-[60ch] md:max-w-[42ch] text-[clamp(1.05rem,1.8vw,1.22rem)] leading-relaxed text-[#c9d2dd]" style={{ animationDelay: '0.16s' }}>
          {HERO.lede}
        </p>
        <div className="rise flex flex-wrap gap-3" style={{ animationDelay: '0.24s' }}>
          <Button href="#specs" variant="solid">View specifications</Button>
          <Button href="#applications">Applications</Button>
        </div>

        <ul
          className="rise mt-[clamp(24px,5vw,56px)] grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-panel/70 backdrop-blur-sm md:grid-cols-4"
          style={{ animationDelay: '0.32s' }}
        >
          {STATS.map((s, i) => {
            // Two columns on phones (an odd last figure spans both), one row from md up.
            const last = i === STATS.length - 1
            const wide = last && STATS.length % 2 === 1
            return (
              <li
                key={s.label}
                className={`grid gap-1 px-5 py-5 border-line ${i % 2 === 0 && !wide ? 'border-r' : ''} ${i < STATS.length - 2 ? 'border-b md:border-b-0' : ''} ${last ? '' : 'md:border-r'} ${wide ? 'col-span-2 md:col-span-1' : ''}`}
              >
                <b className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-none tabular-nums">
                  {s.value}
                  <small className="ml-1 font-mono text-[0.8rem] font-medium text-muted">{s.unit}</small>
                </b>
                <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">{s.label}</span>
              </li>
            )
          })}
        </ul>
      </Wrap>
    </section>
  )
}
