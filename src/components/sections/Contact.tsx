import { siteContent, WHATSAPP_HREF, PHONE } from '@/lib/content'
import { IconWhatsApp, IconPhone, IconMapPin } from '@/components/ui/icons'

const { contact } = siteContent

export default function Contact() {
  return (
    <section className="bg-white py-14 lg:py-20" id="contact">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-[#60b22e] text-xs font-bold tracking-widest">CONTACTO</span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
          {contact.headline}
        </h2>
        <p className="mt-3 text-slate-500 text-lg">{contact.sub}</p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#60b22e] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#4d9424] transition-colors shadow-lg shadow-[#60b22e]/20"
          >
            <IconWhatsApp className="w-5 h-5" />
            Chatear por WhatsApp
          </a>

          <a
            href={PHONE.href}
            className="flex items-center justify-center gap-3 border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-semibold text-base hover:border-slate-400 hover:text-slate-900 transition-colors"
          >
            <IconPhone className="w-5 h-5" />
            Llamar ahora
          </a>
        </div>

        {/* Address */}
        <a
          href={contact.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 mt-6 text-slate-400 hover:text-slate-600 transition-colors text-sm"
        >
          <IconMapPin className="w-4 h-4 flex-shrink-0" />
          {contact.address}
        </a>
      </div>
    </section>
  )
}
