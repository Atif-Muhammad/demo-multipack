import { useState } from 'react'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [leftRef, leftInView] = useInView()
  const [rightRef, rightInView] = useInView()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setSent(false); setForm({ name: '', company: '', email: '', phone: '', message: '' }) }, 5000)
  }

  const inputClass = "w-full px-0 py-3 bg-transparent border-b border-white/[0.08] text-stone-200 text-sm placeholder-stone-700 focus:outline-none focus:border-[#c8a96e]/60 transition-colors duration-300"
  const labelClass = "block text-[10px] font-black text-stone-600 tracking-[0.25em] uppercase mb-1"

  return (
    <section id="contact" className="bg-[#0e1109] relative overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="grid lg:grid-cols-2 min-h-[600px]">

        {/* Left — dark info panel */}
        <div
          ref={leftRef}
          className={`relative bg-[#0c0f0a] px-12 lg:px-16 py-24 flex flex-col justify-center reveal-l ${leftInView ? 'in' : ''}`}
        >
          {/* Background image */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://multipackpk.com/uploads/bins.jpeg"
              alt=""
              className="img-cover opacity-[0.07]"
            />
          </div>

          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#c8a96e]" />
              <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">Contact Us</span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight mb-8">
              Let's Discuss
              <br />
              Your Requirements
            </h2>

            <div className="space-y-6">
              {[
                { label: 'Head Office', val: '205, 2nd Floor, PSX New Building, Mall Road, Lahore' },
                { label: 'Factory', val: '26-B, Small Sundar Estate, Sundar Raiwind Road, Lahore' },
                { label: 'Email', val: 'sales@multipackpk.com' },
                { label: 'General Enquiry', val: '+92 320 001 2588  ·  +92 325 494 9222' },
                { label: 'Injection Moulding', val: '+92 309 480 1105  ·  +92 309 963 9220' },
                { label: 'Packaging & Tapes', val: '+92 321 658 6691' },
                { label: 'Karachi Dealership', val: '+92 303 208 5593' },
              ].map(item => (
                <div key={item.label}>
                  <div className="text-[10px] font-black text-stone-600 tracking-[0.25em] uppercase mb-1">{item.label}</div>
                  <div className="text-stone-300 text-sm">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div
          ref={rightRef}
          className={`px-12 lg:px-16 py-24 flex flex-col justify-center reveal-r ${rightInView ? 'in' : ''}`}
          style={{ transitionDelay: '100ms' }}
        >
          {sent ? (
            <div className="animate-scale-in">
              <div className="w-12 h-px bg-[#c8a96e] mb-8" />
              <h3 className="text-2xl font-black text-white mb-3">Message Received</h3>
              <p className="text-stone-500 text-sm">Our team will respond within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <div className="w-8 h-px bg-[#c8a96e] mb-8" />
                <h3 className="text-xl font-black text-white tracking-tight">Send an Enquiry</h3>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input type="text" required value={form.name} onChange={set('name')} placeholder="Your name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Company</label>
                  <input type="text" value={form.company} onChange={set('company')} placeholder="Company name" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Email</label>
                  <input type="email" required value={form.email} onChange={set('email')} placeholder="your@email.com" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+92 300 000 0000" className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Message</label>
                <textarea required rows={4} value={form.message} onChange={set('message')}
                  placeholder="Describe your requirements, quantities, and any specific needs..."
                  className={`${inputClass} resize-none`} />
              </div>

              <button
                type="submit"
                className="group flex items-center gap-3 px-8 py-4 bg-[#c8a96e] text-[#0c0f0a] text-[11px] font-black tracking-[0.2em] uppercase hover:bg-[#d4b87a] transition-colors duration-300"
              >
                Send Enquiry
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
