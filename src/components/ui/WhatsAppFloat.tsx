import { WHATSAPP_HREF } from '@/lib/content'
import { IconWhatsApp } from '@/components/ui/icons'

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip — visible on hover via CSS */}
      <span className="hidden sm:block bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 translate-y-1 pointer-events-none mr-1">
        Habla directo con un asesor
      </span>

      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chatear por WhatsApp con un asesor técnico"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#60b22e] text-white shadow-xl hover:bg-[#4d9424] transition-colors"
      >
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full bg-[#60b22e] animate-pulse-ring"
          aria-hidden="true"
        />
        <IconWhatsApp className="w-7 h-7 relative z-10" />
      </a>
    </div>
  )
}
