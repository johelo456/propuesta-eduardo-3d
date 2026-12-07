import { Radio, Sparkles, Stamp } from 'lucide-react';
import { CORE_PILLARS, FOUR_NETWORKS } from '../data/proposal';

export function StrategySection() {
  return (
    <section id="idea" className="relative mx-auto max-w-5xl scroll-mt-20 px-5 py-24 sm:px-8">
      <div className="hairline-glow mb-20" />

      {/* Clear human title */}
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          El plan en 3 pasos sencillos
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-[#cfd8fa]">
          Como todavía estás explorando qué tipo de productos 3D se venden mejor, no vamos a
          adivinar. Vamos a dejar que los propios videos y ventas nos digan cuál funciona más.
        </p>
      </div>

      {/* 3 big, airy, super readable steps */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {CORE_PILLARS.map((item) => (
          <div
            key={item.step}
            className="panel-luminous flex flex-col justify-between rounded-3xl p-7"
          >
            <div>
              <span className="font-display text-3xl font-extrabold text-sky-300 tabular-nums">
                {item.step}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#cbd4f7]">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Two ultra-clear clarifications: Seal vs Videos + 4 Social Networks */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="panel-luminous-strong rounded-3xl p-7 sm:p-8">
          <div className="flex items-center gap-2.5 text-sky-300">
            <Stamp className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-semibold">Sobre tu sello y tus videos</span>
          </div>
          <h3 className="font-display mt-3 text-xl font-bold text-white">
            Videos limpios para entretener; el sello va en tu marca
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#cbd4f7]">
            Los videos <strong className="text-white">no llevarán sello ni logos encima</strong>{' '}
            para que la gente no sienta que es un comercial. Tu sello oficial lo usamos en tus fotos
            de perfil, tus páginas web, stickers y tarjetas dentro de cada paquete que envíes.
          </p>
        </div>

        <div className="panel-luminous-strong rounded-3xl p-7 sm:p-8">
          <div className="flex items-center gap-2.5 text-violet-300">
            <Radio className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-semibold">Las 4 redes desde el inicio</span>
          </div>
          <h3 className="font-display mt-3 text-xl font-bold text-white">
            Mismo contenido al comienzo, luego separamos por red
          </h3>
          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#cbd4f7]">
            {FOUR_NETWORKS.map((n) => (
              <div key={n.name} className="flex items-start gap-2.5">
                <Sparkles className="mt-1 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <p>
                  <strong className="text-white">{n.name}:</strong> {n.note}
                </p>
              </div>
            ))}
            <p className="pt-1 text-xs text-[#a5b4e6]">
              Con los resultados reales del primer mes, a futuro vamos separando qué tipo de
              producto funciona mejor en cada red social.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
