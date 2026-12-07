import { Camera, Check, ShieldCheck, Sparkles, Video } from 'lucide-react';
import { CLIENT_NAME, FOUR_WEEKS, STUDIO_NAME } from '../data/proposal';

export function ActionPlanSection() {
  return (
    <>
      {/* How we work together — dead simple, zero jargon */}
      <section id="trabajo" className="relative mx-auto max-w-5xl scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="hairline-glow mb-20" />

        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Cómo trabajamos juntos (sin enredos)
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#cfd8fa]">
            Cada quien hace lo que mejor sabe hacer. Así cuidamos tu tiempo, no pagas alquiler de
            equipos y sacamos varios videos en una sola tarde.
          </p>
        </div>

        {/* Clean 2-column role split */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="panel-luminous rounded-3xl p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-sky-300">
              <Camera className="h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-semibold">Tu parte en el taller ({CLIENT_NAME})</span>
            </div>
            <ul className="mt-5 space-y-4 text-base text-[#cbd4f7]">
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Pones tu cámara y tus luces para ahorrar costos de alquiler.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  Dejas listas las piezas impresas{' '}
                  <strong className="text-white">48 horas antes</strong> de grabar para no perder
                  tiempo esperando la impresora.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Atiendes los mensajes de pedidos a medida y haces los envíos.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Sigues haciendo tus Lives por tu cuenta (no nos metemos ahí todavía).</span>
              </li>
            </ul>
          </div>

          <div className="panel-luminous-strong rounded-3xl p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-violet-300">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-semibold">Mi parte ({STUDIO_NAME})</span>
            </div>
            <ul className="mt-5 space-y-4 text-base text-[#cbd4f7]">
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                <span>Diseño tu marca, tu sello oficial y abro tus 4 redes desde cero.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                <span>Coordino y dejo listas tus páginas web probadas y listas para cobrar.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                <span>
                  <strong className="text-white">Voy hasta tu taller</strong> a dirigir y grabar
                  todo un lote de videos en una sola jornada de 3 a 4 horas.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                <span>
                  Edito los videos, los publico en las 4 redes y revisamos juntos qué se vende más.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Simple 4-week strip — clean horizontal flow, no dense tables */}
        <div className="mt-14">
          <h3 className="font-display text-xl font-bold text-white">Tu primer mes en 4 semanas</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_WEEKS.map((item) => (
              <div key={item.week} className="panel-luminous rounded-2xl p-5">
                <p className="text-xs font-bold text-sky-300">{item.week}</p>
                <p className="font-display mt-1.5 text-lg font-bold text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paid Ads Annex — crystal clear & protective of client's money */}
      <section id="pauta" className="relative mx-auto max-w-5xl scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="hairline-glow mb-20" />

        <div className="panel-luminous-strong rounded-[2rem] p-8 sm:p-11">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-950/55 px-4 py-1.5 text-xs font-semibold text-emerald-200">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Publicidad pagada hoy: $0 COP</span>
          </div>

          <h2 className="font-display mt-5 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Primero probamos gratis. Solo pagamos anuncios en videos que ya funcionaron.
          </h2>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#cfd8fa]">
            No quiero que botes dinero probando anuncios a ciegas. Primero subimos contenido
            orgánico para ver qué videos le gustan de verdad a la gente y qué productos piden.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-indigo-300/20 bg-[#0d0a2a]/65 p-6">
              <div className="flex items-center gap-2 text-base font-bold text-white">
                <Video className="h-5 w-5 text-sky-300" aria-hidden="true" />
                <span>Cómo funcionará a futuro</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#c6d0f5]">
                Cuando ya tengamos resultados claros y tú quieras acelerar, tomamos{' '}
                <strong className="text-white">
                  hasta 10 videos ya publicados que hayan tenido buen resultado
                </strong>{' '}
                y los promocionamos directo a su página de compra. Desde el día 1 dejamos las
                páginas listas para medir visitas sin gastar un peso.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-300/25 bg-[#0f1038]/75 p-6">
              <p className="font-display text-base font-bold text-white">
                Referencia a futuro (NO se paga hoy)
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-indigo-300/15 pb-3">
                  <span className="text-[#c6d0f5]">Anuncios directo a Meta / TikTok</span>
                  <div className="text-right tabular-nums">
                    <p className="font-bold text-white">$300.000 – $600.000 COP/mes</p>
                    <p className="text-xs text-[#9fb0e8]">~$85 – $170 USD/mes</p>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[#c6d0f5]">Manejo (hasta 10 videos ganadores)</span>
                  <div className="text-right tabular-nums">
                    <p className="font-bold text-white">$350.000 – $500.000 COP/mes</p>
                    <p className="text-xs text-[#9fb0e8]">~$100 – $142 USD/mes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
