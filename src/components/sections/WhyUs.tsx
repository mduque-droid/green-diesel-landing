import { siteContent } from '@/lib/content'
import { IconClock, IconCpu, IconBadgeCheck } from '@/components/ui/icons'

const { whyUs } = siteContent

const iconMap = {
  speed: <IconClock className="w-7 h-7" />,
  tech: <IconCpu className="w-7 h-7" />,
  warranty: <IconBadgeCheck className="w-7 h-7" />,
} as const

type ItemId = keyof typeof iconMap

export default function WhyUs() {
  return (
    <section className="bg-white py-20 lg:py-28" id="nosotros">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#60b22e] text-xs font-bold tracking-widest">{whyUs.label}</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            {whyUs.headline}
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-8">
          {whyUs.items.map((item) => (
            <div key={item.id} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#60b22e]/10 text-[#60b22e] flex items-center justify-center mx-auto mb-5">
                {iconMap[item.id as ItemId]}
              </div>
              <h3 className="font-bold text-slate-950 text-xl mb-3">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
