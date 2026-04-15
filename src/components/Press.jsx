import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const pressItems = [
  {
    id: 1,
    lang: 'EN',
    title: 'Supplier of Quality Plastic Crates',
    excerpt: 'We are amongst the top manufacturers of plastic crates handling products for businesses in Pakistan. Food Wastage is one of the biggest challenges the world is facing. Around 40% of the food produced in the world is wasted. The main reason for food wastage is the lack of good transportation and storage capabilities.',
    full: 'Farmers around the world are looking for out of the box solutions to preserve the vegetables and fruits for a longer period of time so that their hard work to feed 7 Billion People around the world is not wasted. Multipack Pakistan provides world-class plastic crates that are durable, hygienic, and cost-effective.',
    date: 'March 2024',
    category: 'Company News',
  },
  {
    id: 2,
    lang: 'FR',
    title: 'Fournisseur de Caisses en Plastique de Qualité',
    excerpt: 'Être reconnu comme fabricant fiable de caisses en plastique variées depuis plusieurs années. Nous recevons des commandes en grande quantité pour nos produits en plastique et les fournissons aux entreprises de tout le Pakistan.',
    full: "Nous proposons des produits en plastique de qualité. Contrairement à d'autres fournisseurs au Pakistan, MP plastics se consacre à fournir des produits en plastique fiables ainsi qu'un excellent service après-vente à tous nos clients. Nous visons à être vos fournisseurs privilégiés pour tous les produits de manutention.",
    date: 'March 2024',
    category: 'Communiqué',
  },
  {
    id: 3,
    lang: 'EN',
    title: 'Multipack Expands Production Capacity',
    excerpt: 'Multipack Pakistan announces significant expansion of its manufacturing facilities to meet growing demand for plastic crates across the agricultural and industrial sectors.',
    full: 'The expansion includes state-of-the-art injection molding machines and quality control systems, enabling Multipack to double its production capacity while maintaining the highest quality standards.',
    date: 'January 2024',
    category: 'Expansion',
  },
  {
    id: 4,
    lang: 'EN',
    title: 'Partnership with Agricultural Sector',
    excerpt: 'Multipack Pakistan forges strategic partnerships with leading agricultural cooperatives to provide affordable, high-quality plastic crates to farmers across Punjab and Sindh.',
    full: 'This initiative aims to reduce post-harvest losses by providing farmers with access to premium storage and transportation solutions at competitive prices, directly contributing to food security in Pakistan.',
    date: 'November 2023',
    category: 'Partnership',
  },
]

function PressCard({ item, i, inView }) {
  const [open, setOpen] = useState(false)

  return (
    <article
      className={`group border-b border-white/[0.05] py-8 first:pt-0 hover:pl-2 transition-all duration-300 reveal ${inView ? 'in' : ''}`}
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      <div className="flex items-start gap-6">
        {/* Lang badge */}
        <div className="flex-shrink-0 w-10 h-10 border border-white/[0.08] flex items-center justify-center mt-1">
          <span className="text-[10px] font-black text-stone-500 tracking-widest">{item.lang}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[10px] font-black text-[#c8a96e] tracking-[0.2em] uppercase">{item.category}</span>
            <span className="w-1 h-1 bg-stone-700 rounded-full" />
            <span className="text-[10px] text-stone-600 tracking-wide">{item.date}</span>
          </div>

          <h3 className="text-white font-black text-lg tracking-tight mb-3 group-hover:text-[#c8a96e] transition-colors duration-300 leading-snug">
            {item.title}
          </h3>

          <p className="text-stone-500 text-sm leading-relaxed">
            {item.excerpt}
          </p>

          {open && (
            <p className="text-stone-500 text-sm leading-relaxed mt-3 pt-3 border-t border-white/[0.05]">
              {item.full}
            </p>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="mt-4 flex items-center gap-2 text-[10px] font-black text-stone-600 hover:text-[#c8a96e] tracking-[0.2em] uppercase transition-colors duration-300"
          >
            {open ? 'Show Less' : 'Read More'}
            <span className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>↓</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Press() {
  const [titleRef, titleInView] = useInView()
  const [listRef, listInView] = useInView()

  return (
    <section id="press" className="py-28 bg-[#0c0f0a] relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-3 gap-16">

          {/* Left — sticky header */}
          <div ref={titleRef} className={`reveal-l ${titleInView ? 'in' : ''}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#c8a96e]" />
              <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">Press</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight mb-4">
              News &
              <br />
              Press Releases
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed">
              Latest announcements, expansions, and press releases from Multipack Pakistan.
            </p>
          </div>

          {/* Right — articles */}
          <div ref={listRef} className="lg:col-span-2">
            {pressItems.map((item, i) => (
              <PressCard key={item.id} item={item} i={i} inView={listInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
