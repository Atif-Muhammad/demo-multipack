import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const products = [
  {
    id: 1,
    name: 'Plastic Pallets',
    slug: 'plastic-palet',
    img: 'https://multipackpk.com/uploads/pallets.jpeg',
    desc: 'High-quality pallets for food industry, shopping malls, supermarkets, packaging, beverage, agriculture, textiles, rice, metal and steel industries.',
    tags: ['Food Industry', 'Agriculture', 'Textiles', 'Heavy Duty'],
  },
  {
    id: 2,
    name: 'Plastic Crates & Baskets',
    slug: 'crates',
    img: 'https://multipackpk.com/uploads/baskets.jpeg',
    desc: 'Multi-purpose stackable and non-stackable crates for agriculture and industrial sectors. Available in all sizes from jumbo to compact.',
    tags: ['Agriculture', 'Food Storage', 'Stackable', 'Industrial'],
  },
  {
    id: 3,
    name: 'Plastic Buckets',
    slug: 'buckets',
    img: 'https://multipackpk.com/uploads/ghee-bucket1.webp',
    desc: 'Food-grade plastic buckets for ghee, dairy, and food product manufacturers. Custom printing and branding available.',
    tags: ['Food Grade', 'Dairy', 'Custom Print'],
  },
  {
    id: 4,
    name: 'Adhesive Tapes',
    slug: 'Adhesive-Tapes',
    img: 'https://multipackpk.com/uploads/Adhesive.webp',
    desc: 'Industrial-grade adhesive tapes for packaging, sealing, and manufacturing applications across all sectors.',
    tags: ['Packaging', 'Industrial', 'Sealing'],
  },
  {
    id: 5,
    name: 'Flexible Packaging',
    slug: 'plain-packaging',
    img: 'https://multipackpk.com/uploads/plain-flex-min.jpg',
    desc: 'LDPE stretch wrap film, heat shrink packaging, trash bags, polythene bags, agriculture films, and printed packaging.',
    tags: ['LDPE Film', 'Shrink Wrap', 'Agriculture', 'Printed'],
  },
  {
    id: 6,
    name: 'Garbage & Trash Bins',
    slug: 'bins',
    img: 'https://multipackpk.com/uploads/bins.jpeg',
    desc: 'Industrial and commercial waste management bins. Durable, hygienic, and available in multiple sizes for all environments.',
    tags: ['Industrial', 'Commercial', 'Waste Management'],
  },
  {
    id: 7,
    name: 'Drums & Jerry Cans',
    slug: 'drums',
    img: 'https://multipackpk.com/uploads/dd.jpg',
    desc: 'Heavy-duty plastic drums and jerry cans for chemical, food, and industrial liquid storage and transport.',
    tags: ['Chemical', 'Food Safe', 'Liquid Storage'],
  },
]

function ProductCard({ p, i, inView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={`https://multipackpk.com/${p.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block relative overflow-hidden bg-[#111410] border border-white/[0.05] hover:border-[#c8a96e]/30 transition-all duration-500 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${i * 70}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-[#0c0f0a]">
        <img
          src={p.img}
          alt={p.name}
          className="img-cover transition-transform duration-700"
          style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111410] via-transparent to-transparent" />
        {/* Gold top line on hover */}
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-[#c8a96e] transition-all duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* Body */}
      <div className="p-6">
        <h3 className="text-white font-black text-base mb-2 tracking-tight group-hover:text-[#c8a96e] transition-colors duration-300">
          {p.name}
        </h3>
        <p className="text-stone-500 text-sm leading-relaxed mb-4">{p.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {p.tags.map(t => (
            <span key={t} className="text-[10px] font-bold text-stone-600 border border-white/[0.06] px-2 py-0.5 tracking-wide uppercase">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[#c8a96e] text-[11px] font-black tracking-[0.2em] uppercase">
          View Product
          <span className={`transition-transform duration-300 ${hovered ? 'translate-x-1' : ''}`}>→</span>
        </div>
      </div>
    </a>
  )
}

export default function Products() {
  const [titleRef, titleInView] = useInView()
  const [gridRef, gridInView] = useInView(0.05)

  return (
    <section id="products" className="py-28 bg-[#0c0f0a] relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-8">

        {/* Header */}
        <div ref={titleRef} className={`mb-16 reveal ${titleInView ? 'in' : ''}`}>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-8 h-px bg-[#c8a96e]" />
            <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">Product Range</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 items-end">
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Complete Plastic
              <br />
              Manufacturing Range
            </h2>
            <p className="text-stone-500 text-base leading-relaxed">
              From injection-moulded crates and pallets to flexible packaging and adhesive tapes — manufactured at our advanced facility in Sundar Industrial Estate, Lahore.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/[0.04]">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} inView={gridInView} />
          ))}
          {/* CTA tile */}
          <a
            href="https://multipackpk.com/uploads/multipack-catalog.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col items-center justify-center bg-[#c8a96e] p-8 text-center hover:bg-[#d4b87a] transition-colors duration-300 min-h-[300px] ${
              gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: `${products.length * 70}ms` }}
          >
            <div className="text-[#0c0f0a] font-black text-xl mb-3 tracking-tight">Download Full Catalog</div>
            <div className="text-[#0c0f0a]/60 text-sm mb-6">All products, specs & pricing</div>
            <div className="flex items-center gap-2 text-[#0c0f0a] text-[11px] font-black tracking-[0.2em] uppercase border-b border-[#0c0f0a]/30 pb-0.5 group-hover:border-[#0c0f0a]/60 transition-colors">
              PDF Download
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
