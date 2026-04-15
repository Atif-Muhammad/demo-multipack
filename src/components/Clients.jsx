import { useInView } from '../hooks/useInView'

const clients = [
  { name: 'Pepsi',        img: 'https://multipackpk.com/images/logos/Pepsi.png' },
  { name: 'Al Fatah',     img: 'https://multipackpk.com/images/logos/al.jpg' },
  { name: 'SNP',          img: 'https://multipackpk.com/images/logos/snp.jpg' },
  { name: 'Suzuki',       img: 'https://multipackpk.com/images/logos/suzuki.jpg' },
  { name: 'Carrefour',    img: 'https://multipackpk.com/images/logos/carre.jpg' },
  { name: 'Malmo',        img: 'https://multipackpk.com/images/logos/Malmo.PNG' },
  { name: 'Kumas',        img: 'https://multipackpk.com/images/logos/Kumas.PNG' },
  { name: 'KTM',          img: 'https://multipackpk.com/images/logos/KTM.PNG' },
  { name: 'Nadeem',       img: 'https://multipackpk.com/images/logos/Nadeem.PNG' },
  { name: 'Olympia Food', img: 'https://multipackpk.com/images/logos/OlympiaFood.PNG' },
]

// Double for seamless loop
const doubled = [...clients, ...clients]

export default function Clients() {
  const [titleRef, titleInView] = useInView()

  return (
    <section id="clients" className="py-24 bg-[#0c0f0a] relative overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-8 mb-14">
        <div ref={titleRef} className={`reveal ${titleInView ? 'in' : ''}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#c8a96e]" />
            <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">Our Clients</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 items-end">
            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
              Trusted by 500+ Businesses
              <br />
              Across Pakistan
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed">
              From multinational corporations to local enterprises — our plastic solutions power businesses across agriculture, food, automotive, retail, and industrial sectors.
            </p>
          </div>
        </div>
      </div>

      {/* Scrolling logo strip */}
      <div className="relative overflow-hidden border-t border-b border-white/[0.04] py-8">
        {/* Fade edges */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-[#0c0f0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-[#0c0f0a] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-16 animate-ticker whitespace-nowrap items-center">
          {doubled.map((c, i) => (
            <div
              key={i}
              className="flex-shrink-0 h-10 flex items-center justify-center opacity-30 hover:opacity-70 transition-opacity duration-300 grayscale hover:grayscale-0"
            >
              <img
                src={c.img}
                alt={c.name}
                className="max-h-8 max-w-[100px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Sectors served */}
      <div className="max-w-7xl mx-auto px-8 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/[0.04]">
          {[
            'Food & Beverage',
            'Agriculture',
            'Dairy & Frozen',
            'Textile',
            'Auto Parts',
            'Retail & FMCG',
          ].map((sector, i) => (
            <div key={sector} className="bg-[#0c0f0a] px-6 py-5 text-center hover:bg-[#111410] transition-colors duration-300 group">
              <div className="text-[10px] font-black text-stone-600 group-hover:text-[#c8a96e] tracking-[0.2em] uppercase transition-colors duration-300">
                {sector}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
