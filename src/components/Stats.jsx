import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'

function CountUp({ target, suffix = '', duration = 1600 }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView()

  useEffect(() => {
    if (!inView) return
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(e * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { value: 17,  suffix: '+', label: 'Years in Operation',  sub: 'Since 2007' },
  { value: 500, suffix: '+', label: 'Active Clients',       sub: 'Across Pakistan' },
  { value: 7,   suffix: '',  label: 'Product Categories',   sub: 'Plastic solutions' },
  { value: 100, suffix: '%', label: 'Quality Assured',      sub: 'ISO-grade standards' },
]

export default function Stats() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-[#c8a96e] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '40px 40px' }} />

      <div ref={ref} className="relative max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#0c0f0a]/15">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-8 py-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl lg:text-5xl font-black text-[#0c0f0a] mb-1 tabular-nums leading-none">
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-[#0c0f0a]/80 font-bold text-sm mb-0.5 mt-2">{s.label}</div>
              <div className="text-[#0c0f0a]/50 text-xs tracking-wide">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
