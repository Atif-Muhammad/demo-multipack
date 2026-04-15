import { useInView } from '../hooks/useInView'

const advantages = [
  {
    num: '01',
    title: 'Advanced Injection Moulding',
    desc: 'Manufactured on high-precision injection moulding machines at our state-of-the-art facility in Sundar Industrial Estate.',
  },
  {
    num: '02',
    title: 'Full Product Range',
    desc: 'From crates and pallets to flexible packaging, adhesive tapes, drums, and restaurant supplies — all under one roof.',
  },
  {
    num: '03',
    title: 'Custom Manufacturing',
    desc: 'Stackable and non-stackable designs, custom sizes, printed packaging, and bespoke solutions as per client specifications.',
  },
  {
    num: '04',
    title: 'Nationwide Distribution',
    desc: 'Serving 500+ clients across Pakistan with offices in Lahore and dealerships in Karachi and other major cities.',
  },
]

export default function WhyUs() {
  const [leftRef, leftInView] = useInView()
  const [rightRef, rightInView] = useInView()

  return (
    <section className="bg-[#0e1109] relative overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-8 py-28">
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left — sticky heading */}
          <div ref={leftRef} className={`reveal-l ${leftInView ? 'in' : ''}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#c8a96e]" />
              <span className="text-[#c8a96e] text-[10px] font-black tracking-[0.35em] uppercase">Why Multipack</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight mb-6">
              The Standard for
              <br />
              Plastic Manufacturing
              <br />
              <span className="text-[#c8a96e]">in Pakistan</span>
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed mb-8">
              Our philosophy: quality strives for survival, reputation, and brand. MP Crates and Pallets are among the largest selling brands in Pakistan — tough, lightweight, hygienic, and economical.
            </p>

            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                src="https://multipackpk.com/uploads/pallets.jpeg"
                alt="Multipack pallets"
                className="img-cover opacity-70 hover:opacity-90 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1109]/60 to-transparent" />
            </div>
          </div>

          {/* Right — numbered list */}
          <div ref={rightRef} className={`reveal-r ${rightInView ? 'in' : ''}`}>
            <div className="flex flex-col divide-y divide-white/[0.05]">
              {advantages.map((a, i) => (
                <div
                  key={a.num}
                  className="group py-8 first:pt-0 hover:pl-2 transition-all duration-300"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-start gap-6">
                    <span className="text-[#c8a96e]/30 font-black text-xs tracking-widest mt-1 flex-shrink-0 group-hover:text-[#c8a96e]/60 transition-colors duration-300">
                      {a.num}
                    </span>
                    <div>
                      <h3 className="text-white font-black text-base mb-2 tracking-tight group-hover:text-[#c8a96e] transition-colors duration-300">
                        {a.title}
                      </h3>
                      <p className="text-stone-500 text-sm leading-relaxed">{a.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
