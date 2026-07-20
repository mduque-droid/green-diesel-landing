import { siteContent, WHATSAPP_HREF } from '@/lib/content'
import { IconWrench, IconWhatsApp } from '@/components/ui/icons'

const { emergency } = siteContent

export default function Emergency() {
  return (
    <section className="bg-[#60b22e]" id="emergencia">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block text-white/70 text-xs font-bold tracking-widest mb-4">
              {emergency.label}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance leading-tight">
              {emergency.headline}
            </h2>
            <p className="mt-5 text-white/80 text-lg leading-relaxed">
              {emergency.sub}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {emergency.badges.map((badge) => (
                <li
                  key={badge}
                  className="bg-white/15 text-white text-sm font-medium px-4 py-1.5 rounded-full border border-white/20"
                >
                  {badge}
                </li>
              ))}
            </ul>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-white text-[#4d9424] px-8 py-4 rounded-xl font-bold text-base hover:bg-slate-50 transition-colors shadow-lg"
            >
              <IconWhatsApp className="w-5 h-5" />
              {emergency.cta.label}
            </a>
          </div>

          {/* Visual */}
          <div className="flex items-center justify-center">
            <div className="relative w-48 h-48 lg:w-64 lg:h-64">
              <div className="absolute inset-0 rounded-full bg-white/10 animate-pulse" />
              <div className="absolute inset-6 rounded-full bg-white/15 flex items-center justify-center">
                <IconWrench className="w-20 h-20 lg:w-28 lg:h-28 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
