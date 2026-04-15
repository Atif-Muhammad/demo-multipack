import { useEffect, useRef, useState } from 'react'
import { scrollTo } from '../hooks/useScrollTo'

const slides = [
  {
    img: 'https://multipackpk.com/uploads/pallets.jpeg',
    label: 'Plastic Pallets',
    sub: 'Heavy-duty pallets for food, textile & industrial sectors',
  },
  {
    img: 'https://multipackpk.com/uploads/baskets.jpeg',
    label: 'Crates & Baskets',
    sub: 'Stackable agricultural and commercial crates',
  },
  {
    img: 'https://multipackpk.com/uploads/bins.jpeg',
    label: 'Garbage & Trash Bins',
    sub: 'Industrial-grade waste management solutions',
  },
]

const ticker = [
  'Plastic Pallets', 'Crates & Baskets', 'Flexible Packaging', 'Plastic Buckets',
  'Adhesive Tapes', 'Trash Bins', 'Drums & Jerry Cans', 'Restaurant Supplies',
  'Plastic Pallets', 'Crates & Baskets', 'Flexible Packaging', 'Plastic Buckets',
  'Adhesive Tapes', 'Trash Bins', 'Drums & Jerry Cans', 'Restaurant Supplies',
]

export default function Hero() {
  const [slide, setSlide] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const intervalRef = useRef(null)

  const goTo = (i) => {
    if (i === slide) return
    setTransitioning(true)
    setTimeout(() => {
      setSlide(i)
      setTransitioning(false)
    }, 400)
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTransitioning(true)
      setTimeout(() => {
        setSlide(s => (s + 1) % slides.length)
        setTransitioning(false)
      }, 400)
    }, 5000)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex flex-col overflow-hidden bg-[#0c0f0a]">

      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={slides[slide].img}
          alt={slides[slide].label}
          className="img-cover transition-all duration-700"
          style={{
            opacity: transitioning ? 0 : 0.28,
            transform: transitioning ? 'scale(1.04)' : 'scale(1)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0f0a] via-[#0c0f0a]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0a] via-transparent to-[#0c0f0a]/60" />
      </div>

      {/* Vertical rule */}
      <div className="absolute top-0 bottom-0 left-[calc(50%-1px)] w-px bg-white/[0.03] hidden xl:block" />

      {/* Content */}
      <div className="relative flex-1 flex items-center max-w-7xl mx-auto w-full px-8 pt-32 pb-20">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8 animate-fade-up">
            <div className="w-8 h-px bg-[#c8a96e]" />
            <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">
              Established 2007 · Lahore, Pakistan
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl lg:text-7xl font-black text-white leading-[1.02] tracking-tight mb-6 animate-fade-up delay-100"
            style={{ letterSpacing: '-0.02em' }}
          >
            Pakistan's
            <br />
            <span className="text-[#c8a96e]">Leading</span>
            <br />
            Plastic Manufacturer
          </h1>

          <p className="text-stone-400 text-base lg:text-lg leading-relaxed max-w-lg mb-10 animate-fade-up delay-200">
            Manufacturer and exporter of quality plastic products since 2007. Serving 500+ clients across agriculture, food, textile, and industrial sectors.
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-fade-up delay-300">
            <a
              href="#products"
              onClick={(e) => { e.preventDefault(); scrollTo('products') }}
              className="group flex items-center gap-3 px-7 py-3.5 bg-[#c8a96e] text-[#0c0f0a] text-[11px] font-black tracking-[0.2em] uppercase hover:bg-[#d4b87a] transition-colors duration-300"
            >
              View Products
              <span className="animate-bounce-x">→</span>
            </a>
            <a
              href="https://multipackpk.com/uploads/multipack-catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-7 py-3.5 border border-white/15 text-stone-300 text-[11px] font-black tracking-[0.2em] uppercase hover:border-white/30 hover:text-white transition-all duration-300"
            >
              Download Catalog
            </a>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-24 right-8 flex flex-col gap-2">
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`flex items-center gap-3 group text-right transition-all duration-300 ${i === slide ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
            >
              <div className="text-right hidden lg:block">
                <div className="text-[10px] font-black text-white tracking-widest uppercase">{s.label}</div>
              </div>
              <div className={`h-px transition-all duration-300 ${i === slide ? 'w-8 bg-[#c8a96e]' : 'w-4 bg-white/40'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Ticker */}
      <div className="relative border-t border-white/[0.04] bg-[#0c0f0a]/80 backdrop-blur-sm py-3 overflow-hidden">
        <div className="flex gap-16 animate-ticker whitespace-nowrap">
          {ticker.map((t, i) => (
            <span key={i} className="text-[10px] font-black text-stone-600 uppercase tracking-[0.25em] flex items-center gap-4">
              <span className="w-1 h-1 bg-[#c8a96e]/50 inline-block" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
