import { useInView } from '../hooks/useInView'

const pillars = [
  { label: 'Advanced Manufacturing', desc: 'Produced at one of Pakistan\'s most advanced plastic manufacturing plants with stringent quality standards.' },
  { label: 'Premium Raw Materials', desc: 'Best-grade raw materials with performance-enhancing additives and color pigments for superior durability.' },
  { label: 'Crack & Corrosion Resistant', desc: 'Tough, lightweight and hygienic — crack, chip and corrosion resistant for long service life.' },
  { label: 'Export-Ready Quality', desc: 'Leading manufacturer and exporter of quality plastic products meeting international standards.' },
]

export default function About() {
  const [leftRef, leftInView] = useInView()
  const [rightRef, rightInView] = useInView()
  const [pillarsRef, pillarsInView] = useInView()

  return (
    <section id="about" className="bg-[#0e1109] relative overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Top split — image + text */}
      <div className="grid lg:grid-cols-2 min-h-[600px]">

        {/* Image side */}
        <div
          ref={leftRef}
          className={`relative overflow-hidden bg-[#0c0f0a] reveal-l ${leftInView ? 'in' : ''}`}
        >
          <img
            src="https://multipackpk.com/uploads/baskets.jpeg"
            alt="Multipack manufacturing"
            className="img-cover opacity-60"
            style={{ minHeight: '500px' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0e1109]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1109] via-transparent to-transparent" />

          {/* Overlay stat */}
          <div className="absolute bottom-10 left-10">
            <div className="text-6xl font-black text-white leading-none">2007</div>
            <div className="text-[#c8a96e] text-[11px] font-black tracking-[0.3em] uppercase mt-1">Year Established</div>
          </div>
        </div>

        {/* Text side */}
        <div
          ref={rightRef}
          className={`flex flex-col justify-center px-12 lg:px-16 py-20 reveal-r ${rightInView ? 'in' : ''}`}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-[#c8a96e]" />
            <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">About Multipack</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight mb-6">
            One of Pakistan's Leading
            <br />
            <span className="text-[#c8a96e]">Plastic Manufacturers</span>
            <br />
            & Exporters
          </h2>

          <p className="text-stone-400 text-sm leading-relaxed mb-4">
            Established in 2007, Multipack introduces itself as one of the leading manufacturers and exporters of quality plastic products from Pakistan. Our customers include Food Products Manufacturers, Agri Companies, Production Houses, Dairy Product Manufacturers, Fruit Growers, Vegetable Growers, Textile Companies, Auto Parts Manufacturers, and Frozen Food Manufacturers.
          </p>
          <p className="text-stone-500 text-sm leading-relaxed mb-8">
            MP Crates and Pallets are among the largest selling brands in Pakistan, covering virtually every size from jumbo to compact, offering numerous varieties of specialty crates and pallets produced at the country's most advanced plastic manufacturing plant.
          </p>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm text-stone-400">
              <div className="w-1 h-1 bg-[#c8a96e]" />
              Head Office: 205, 2nd Floor, PSX New Building, Mall Road, Lahore
            </div>
            <div className="flex items-center gap-3 text-sm text-stone-400">
              <div className="w-1 h-1 bg-[#c8a96e]" />
              Factory: 26-B, Small Sundar Estate, Sundar Raiwind Road, Lahore
            </div>
          </div>
        </div>
      </div>

      {/* Pillars row */}
      <div ref={pillarsRef} className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
          {pillars.map((p, i) => (
            <div
              key={p.label}
              className={`group bg-[#0e1109] p-8 hover:bg-[#111410] transition-colors duration-300 reveal ${pillarsInView ? 'in' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-8 h-px bg-[#c8a96e]/40 mb-6 group-hover:bg-[#c8a96e] transition-colors duration-300" />
              <h3 className="text-white font-black text-sm tracking-tight mb-3">{p.label}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
