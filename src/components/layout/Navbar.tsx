import Image from 'next/image'
import { WHATSAPP_HREF } from '@/lib/content'
import { IconWhatsApp } from '@/components/ui/icons'

export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
        <a href="/" aria-label="Green Diesel — inicio">
          <Image
            src="/images/logo.png"
            alt="Green Diesel"
            width={160}
            height={52}
            className="h-10 w-auto object-contain"
            priority
          />
        </a>

        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#60b22e] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#4d9424] transition-colors"
        >
          <IconWhatsApp className="w-4 h-4" />
          <span className="hidden sm:inline">Contactar ahora</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </nav>
    </header>
  )
}
