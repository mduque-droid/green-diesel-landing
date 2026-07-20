import Image from 'next/image'
import { siteContent, WHATSAPP_HREF, PHONE } from '@/lib/content'
import { IconWhatsApp, IconPhone, IconMapPin } from '@/components/ui/icons'

const { footer } = siteContent

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <a href="/" aria-label="Green Diesel — inicio" className="inline-block mb-4">
              <Image
                src="/images/logo.png"
                alt="Green Diesel"
                width={140}
                height={46}
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="text-slate-500 text-sm leading-relaxed">{footer.tagline}</p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs text-slate-500 font-semibold tracking-widest mb-4">CONTACTO</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-400 hover:text-[#60b22e] text-sm transition-colors"
                >
                  <IconWhatsApp className="w-4 h-4 flex-shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={PHONE.href}
                  className="flex items-center gap-2 text-slate-400 hover:text-[#60b22e] text-sm transition-colors"
                >
                  <IconPhone className="w-4 h-4 flex-shrink-0" />
                  {PHONE.display}
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Calle+31+%23+29+-+10,+Medellín,+Antioquia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-slate-400 hover:text-[#60b22e] text-sm transition-colors"
                >
                  <IconMapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  {footer.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs text-slate-500 font-semibold tracking-widest mb-4">SERVICIOS</p>
            <ul className="space-y-2">
              {['Inyección diésel', 'Diagnóstico computarizado', 'Turbos', 'Control de opacidad', 'Asistencia en vía'].map((s) => (
                <li key={s} className="text-slate-400 text-sm">{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-600 text-xs">{footer.legal}</p>
        </div>
      </div>
    </footer>
  )
}
