import { scrollTo } from '../hooks/useScrollTo'

export default function Footer() {
  return (
    <footer className="bg-[#080a06] relative">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-8 pt-16 pb-10">
        <div className="grid md:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 border border-[#c8a96e]/40 flex items-center justify-center">
                <span className="text-[#c8a96e] font-black text-xs tracking-widest">MP</span>
              </div>
              <div>
                <div className="text-white font-black text-sm tracking-[0.12em] uppercase">Multipack</div>
                <div className="text-stone-600 text-[9px] tracking-[0.3em] uppercase -mt-0.5">Pakistan</div>
              </div>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed max-w-xs mb-6">
              Leading manufacturer and exporter of quality plastic products from Pakistan since 2007. Serving 500+ clients across agriculture, food, textile, and industrial sectors.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/muiltipack/" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 border border-white/[0.06] flex items-center justify-center text-stone-600 hover:text-[#c8a96e] hover:border-[#c8a96e]/30 transition-all duration-300 text-xs font-black">
                f
              </a>
              <a href="https://www.linkedin.com/company/multipackpk" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 border border-white/[0.06] flex items-center justify-center text-stone-600 hover:text-[#c8a96e] hover:border-[#c8a96e]/30 transition-all duration-300 text-xs font-black">
                in
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-black text-[10px] tracking-[0.25em] uppercase mb-5">Products</h4>
            <ul className="space-y-3">
              {[
                ['Plastic Pallets', 'plastic-palet'],
                ['Crates & Baskets', 'crates'],
                ['Plastic Buckets', 'buckets'],
                ['Flexible Packaging', 'packaging'],
                ['Adhesive Tapes', 'Adhesive-Tapes'],
                ['Garbage Bins', 'bins'],
                ['Drums & Jerry Cans', 'drums'],
              ].map(([label, slug]) => (
                <li key={label}>
                  <a href={`https://multipackpk.com/${slug}`} target="_blank" rel="noopener noreferrer"
                    className="text-stone-600 text-xs hover:text-[#c8a96e] transition-colors duration-200 tracking-wide">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-black text-[10px] tracking-[0.25em] uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                ['About Us', 'about'],
                ['Products', 'products'],
                ['Our Clients', 'clients'],
                ['Press', 'press'],
                ['Contact', 'contact'],
              ].map(([label, id]) => (
                <li key={label}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => { e.preventDefault(); scrollTo(id) }}
                    className="text-stone-600 text-xs hover:text-[#c8a96e] transition-colors duration-200 tracking-wide"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://multipackpk.com/uploads/multipack-catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-600 text-xs hover:text-[#c8a96e] transition-colors duration-200 tracking-wide"
                >
                  Download Catalog
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-700 text-xs tracking-wide">© 2024 Multipack Pakistan. All rights reserved.</p>
          <p className="text-stone-700 text-xs tracking-wide">sales@multipackpk.com · +92 320 001 2588</p>
        </div>
      </div>
    </footer>
  )
}
