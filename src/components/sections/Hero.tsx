import { siteContent, WHATSAPP_HREF, PHONE } from '@/lib/content'
import { IconWhatsApp, IconPhone } from '@/components/ui/icons'

const { hero } = siteContent

export default function Hero() {
  return (
    <section className="relative bg-slate-950 overflow-hidden">
      {/* Green glow background */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #60b22e 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 bg-[#60b22e]/10 text-[#60b22e] text-xs font-semibold tracking-widest px-4 py-1.5 rounded-full border border-[#60b22e]/20 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#60b22e] animate-pulse" aria-hidden="true" />
          {hero.badge}
        </span>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white text-balance leading-tight">
          {hero.headline}
          <br />
          <span className="text-[#60b22e]">{hero.headlineAccent}</span>
        </h1>

        {/* Sub */}
        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto text-pretty leading-relaxed">
          {hero.sub}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#60b22e] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#4d9424] transition-colors shadow-lg shadow-[#60b22e]/20 w-full sm:w-auto justify-center"
          >
            <IconWhatsApp className="w-5 h-5" />
            {hero.cta.primary.label}
          </a>
          <a
            href={hero.cta.secondary.href}
            className="flex items-center gap-2 border border-slate-600 text-slate-300 px-8 py-4 rounded-xl font-semibold text-base hover:border-slate-400 hover:text-white transition-colors w-full sm:w-auto justify-center"
          >
            {hero.cta.secondary.label}
          </a>
        </div>

        {/* Phone */}
        <a
          href={PHONE.href}
          className="inline-flex items-center gap-2 mt-6 text-slate-500 hover:text-slate-300 transition-colors text-sm"
        >
          <IconPhone className="w-4 h-4" />
          {PHONE.display}
        </a>

        {/* Trust badges */}
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
          {hero.trust.map((item) => (
            <li key={item} className="flex items-center gap-2 text-slate-500 text-sm">
              <span className="w-1 h-1 rounded-full bg-[#60b22e]" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
