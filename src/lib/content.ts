export const WHATSAPP_HREF = 'https://wa.me/qr/GLS6NCNVCSWMP1'

export const SITE_URL = 'https://greendiesel.com' // TODO: reemplazar con el dominio real

export const PHONE = {
  display: '+57 311 890 1372',
  href: 'tel:+573118901372',
} as const

export const siteContent = {
  meta: {
    title: 'Green Diesel — Laboratorio Diésel en Medellín | Inyección y Turbos',
    description:
      'Laboratorio especializado en inyección diésel convencional y Common Rail, turbos y asistencia mecánica en vía en Medellín y Valle de Aburrá.',
  },
  nav: {
    brand: 'Green Diesel',
    cta: { label: 'Contactar ahora', href: WHATSAPP_HREF },
  },
  hero: {
    badge: 'Medellín · Valle de Aburrá',
    headline: '¿Tu diésel varado en vía?',
    headlineAccent: 'Estamos en camino.',
    sub: 'Laboratorio especializado en inyección y turbos diésel. Si tu vehículo se para, un mecánico llega hasta donde estás.',
    cta: {
      primary: { label: 'Hablar con asesor ahora', href: WHATSAPP_HREF },
      secondary: { label: 'Ver servicios', href: '#servicios' },
    },
    trust: ['Diagnóstico computarizado', 'Garantía en todos los trabajos', 'Atención en vía 24/7'],
  },
  emergency: {
    label: 'SERVICIO ESTRELLA',
    headline: 'Mecánico especialista hasta donde estás',
    sub: 'Si tu vehículo diésel se vara en Medellín o el Valle de Aburrá, enviamos un técnico especializado directamente a tu ubicación. Sin demoras, sin excusas. Cada hora parada es dinero perdido.',
    badges: ['Medellín y Valle de Aburrá', 'Respuesta inmediata', 'Técnicos certificados'],
    cta: { label: 'Solicitar asistencia en vía', href: WHATSAPP_HREF },
  },
  services: {
    label: 'SERVICIOS',
    headline: 'Todo lo que tu diésel necesita',
    items: [
      {
        id: 'inyeccion',
        title: 'Inyección diésel',
        description:
          'Reparación y calibración de sistemas convencionales y electrónicos Common Rail. Bombas e inyectores de todas las marcas.',
      },
      {
        id: 'diagnostico',
        title: 'Diagnóstico computarizado',
        description:
          'Scanner de última generación para identificar la falla exacta antes de intervenir el motor. Precisión sin adivinanzas.',
      },
      {
        id: 'turbos',
        title: 'Turbos',
        description:
          'Reparación, mantenimiento y venta de turbocompresores para todas las marcas del mercado diésel colombiano.',
      },
      {
        id: 'opacidad',
        title: 'Control de opacidad',
        description:
          'Pruebas bimestrales preventivas y preparación para tecnicomecánica. Tu vehículo siempre listo y en regla.',
      },
    ],
  },
  brands: {
    label: 'MARCAS QUE ATENDEMOS',
    headline: 'Si es diésel, lo trabajamos',
    vehicles: ['JAC', 'Foton', 'Chevrolet NPR', 'Chevrolet NKH', 'Hyundai', 'KIA', 'Hino', 'Isuzu', 'Agrale'],
    components: ['Bosch', 'Denso'],
  },
  whyUs: {
    label: 'POR QUÉ ELEGIRNOS',
    headline: 'Rapidez, tecnología y garantía',
    items: [
      {
        id: 'speed',
        title: 'Rapidez garantizada',
        description:
          'Sabemos que cada hora con el carro parado es dinero perdido. Priorizamos tiempos de entrega sin sacrificar calidad.',
      },
      {
        id: 'tech',
        title: 'Tecnología de laboratorio',
        description:
          'Equipos especializados para diagnóstico preciso. No adivinamos: los instrumentos nos dicen exactamente qué falla.',
      },
      {
        id: 'warranty',
        title: 'Garantía real',
        description:
          'Respaldamos cada trabajo con garantía. Si algo sale mal después de nuestra intervención, lo resolvemos sin costo.',
      },
    ],
  },
  videos: {
    label: 'GREEN DIESEL EN ACCIÓN',
    headline: 'Así trabajamos',
    sub: 'Laboratorio, diagnóstico y asistencia en vía. Sin filtros.',
    items: [
      { id: '7358572258010565894', title: 'Green Diesel en el taller' },
      { id: '7659768708444753173', title: 'Servicio de inyección diésel' },
      { id: '7585348792749247764', title: 'Laboratorio diésel Medellín' },
      { id: '7657306922344795413', title: 'Reparación de turbo' },
    ],
  },
  contact: {
    headline: 'Hablemos ahora',
    sub: 'Un asesor técnico responde de inmediato. Sin bots, sin esperas.',
    address: 'Calle 31 # 29 - 10, Medellín, Antioquia, Colombia',
    mapsHref: 'https://maps.google.com/?q=Calle+31+%23+29+-+10,+Medellín,+Antioquia',
  },
  footer: {
    brand: 'Green Diesel',
    tagline: 'Expertos en motores, inyección y turbos diésel.',
    address: 'Calle 31 # 29 - 10, Medellín, Antioquia',
    legal: '© 2026 Green Diesel. Todos los derechos reservados.',
  },
} as const
