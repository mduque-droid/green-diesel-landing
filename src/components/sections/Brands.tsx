import { siteContent } from '@/lib/content'

const { brands } = siteContent

export default function Brands() {
  return (
    <section className="bg-slate-50 py-16 lg:py-20" id="marcas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-[#60b22e] text-xs font-bold tracking-widest">{brands.label}</span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-10">
          {brands.headline}
        </h2>

        <div className="space-y-6">
          <div>
            <p className="text-xs text-slate-400 font-semibold tracking-wider mb-3">VEHÍCULOS</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {brands.vehicles.map((brand) => (
                <li
                  key={brand}
                  className="bg-white text-slate-700 font-medium text-sm px-5 py-2 rounded-full border border-slate-200 shadow-sm hover:border-[#60b22e] hover:text-[#4d9424] transition-colors"
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs text-slate-400 font-semibold tracking-wider mb-3">COMPONENTES</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {brands.components.map((brand) => (
                <li
                  key={brand}
                  className="bg-white text-slate-700 font-medium text-sm px-5 py-2 rounded-full border border-slate-200 shadow-sm hover:border-[#60b22e] hover:text-[#4d9424] transition-colors"
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
