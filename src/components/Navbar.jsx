import { useState, useEffect } from 'react'
import { scrollTo } from '../hooks/useScrollTo'

const links = [
  { label: 'Home',     id: 'hero' },
  { label: 'Products', id: 'products' },
  { label: 'About',    id: 'about' },
  { label: 'Clients',  id: 'clients' },
  { label: 'Press',    id: 'press' },
  { label: 'Contact',  id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleClick = (id) => (e) => {
    e.preventDefault()
    scrollTo(id)
    setOpen(false)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-[#0c0f0a]/96 backdrop-blur-xl border-b border-white/[0.04]'
        : 'bg-transparent'
    }`}>
      {/* Top info bar */}
      <div className={`hidden lg:block border-b border-white/[0.04] transition-all duration-500 overflow-hidden ${scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between py-2">
          <div className="flex items-center gap-6 text-[11px] text-stone-500 tracking-wide">
            <a href="mailto:sales@multipackpk.com" className="hover:text-stone-300 transition-colors">sales@multipackpk.com</a>
            <span className="w-px h-3 bg-white/10" />
            <a href="tel:+923200012588" className="hover:text-stone-300 transition-colors">+92 320 001 2588</a>
          </div>
          <div className="text-[11px] text-stone-600 tracking-widest uppercase">
            Established 2007 · Lahore, Pakistan
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-8 flex items-center justify-between py-4">
        {/* Logo */}
        <a href="/" onClick={handleClick('hero')} className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-[#c8a96e]/40 flex items-center justify-center group-hover:border-[#c8a96e]/80 transition-colors duration-300">
            <span className="text-[#c8a96e] font-black text-xs tracking-widest">MP</span>
          </div>
          <div>
            <div className="text-white font-black text-sm tracking-[0.12em] uppercase">Multipack</div>
            <div className="text-stone-600 text-[9px] tracking-[0.3em] uppercase -mt-0.5">Pakistan</div>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map(({ label, id }) => (
            <li key={label}>
              <a
                href={`#${id}`}
                onClick={handleClick(id)}
                className="text-[11px] font-semibold text-stone-400 hover:text-white tracking-[0.15em] uppercase transition-colors duration-300 line-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://multipackpk.com/uploads/multipack-catalog.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-semibold text-stone-400 hover:text-white tracking-[0.15em] uppercase transition-colors duration-300"
          >
            Download Catalog
          </a>
          <a
            href="#contact"
            onClick={handleClick('contact')}
            className="px-5 py-2.5 bg-[#c8a96e] text-[#0c0f0a] text-[11px] font-black tracking-[0.15em] uppercase hover:bg-[#d4b87a] transition-colors duration-300"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`w-5 h-px bg-stone-400 transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`w-5 h-px bg-stone-400 transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-px bg-stone-400 transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-400 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="bg-[#0c0f0a] border-t border-white/[0.04] px-8 py-6 flex flex-col gap-4">
          {links.map(({ label, id }) => (
            <a
              key={label}
              href={`#${id}`}
              onClick={handleClick(id)}
              className="text-[11px] font-semibold text-stone-400 hover:text-white tracking-[0.2em] uppercase transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleClick('contact')}
            className="mt-2 px-5 py-3 bg-[#c8a96e] text-[#0c0f0a] text-[11px] font-black tracking-[0.15em] uppercase text-center"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  )
}
