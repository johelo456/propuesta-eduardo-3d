import { useMemo, useState } from 'react';
import { Check, ExternalLink, MessageCircle, Sparkles } from 'lucide-react';
import {
  BASE_SETUP_COP,
  BASE_SETUP_USD,
  CLIENT_NAME,
  MONTHLY_PLANS,
  STUDIO_NAME,
  TRM_REFERENCE,
  WEB_OPTIONS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  formatCOP,
  formatUSD,
} from '../data/proposal';

export function QuoteConfigurator() {
  const [selectedWebId, setSelectedWebId] = useState<'A' | 'B'>('B');
  const [selectedPlanId, setSelectedPlanId] = useState<'arranque' | 'crecimiento'>('arranque');

  const webOption = useMemo(
    () => WEB_OPTIONS.find((w) => w.id === selectedWebId) ?? WEB_OPTIONS[0],
    [selectedWebId]
  );

  const monthlyPlan = useMemo(
    () => MONTHLY_PLANS.find((p) => p.id === selectedPlanId) ?? MONTHLY_PLANS[0],
    [selectedPlanId]
  );

  const setupCopMin = BASE_SETUP_COP + webOption.copMin;
  const setupCopMax = BASE_SETUP_COP + webOption.copMax;
  const setupUsdMin = BASE_SETUP_USD + webOption.usdMin;
  const setupUsdMax = BASE_SETUP_USD + webOption.usdMax;
  const isRange = setupCopMin !== setupCopMax;

  const setupCopText = isRange
    ? `$${Math.round(setupCopMin).toLocaleString('es-CO')} – $${Math.round(setupCopMax).toLocaleString('es-CO')} COP`
    : formatCOP(setupCopMin);

  const setupUsdText = isRange
    ? `~${formatUSD(setupUsdMin)} – ${formatUSD(setupUsdMax)}`
    : `~${formatUSD(setupUsdMin)}`;

  const whatsappUrl = useMemo(() => {
    const lines = [
      `Hola ${STUDIO_NAME}, soy ${CLIENT_NAME}. Revisé la propuesta para mi proyecto de impresión 3D y quiero arrancar con esta opción:`,
      '',
      `• Pago único inicial (Marca + Sello + 4 Redes + ${webOption.label} - ${webOption.title}): ${setupCopText} (${setupUsdText})`,
      `• Plan mensual: ${monthlyPlan.name} (${monthlyPlan.videosPerMonth} videos / ${monthlyPlan.postsPerMonth} publicaciones al mes) — ${formatCOP(monthlyPlan.cop)} (~${formatUSD(monthlyPlan.usdApprox)}/mes)`,
      `• Publicidad pagada al inicio: $0 COP`,
      '',
      '¿Coordinamos para elegir los 3 primeros productos?',
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [webOption, monthlyPlan, setupCopText, setupUsdText]);

  return (
    <section
      id="cotizacion"
      className="relative mx-auto max-w-5xl scroll-mt-20 px-5 py-24 sm:px-8"
    >
      <div className="hairline-glow mb-20" />

      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Inversión clara: arma tu propuesta en 2 clics
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-[#cfd8fa]">
          Separamos lo que pagas <strong className="text-white">una sola vez</strong> para montar
          todo, de lo que pagas <strong className="text-white">cada mes</strong> por grabar, editar
          y publicar.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        {/* Left: clean, breathable 2-step selector */}
        <div className="space-y-10">
          {/* Step 1: One-time setup */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white">
                1. Montaje inicial (pago único)
              </h3>
              <span className="text-xs text-[#a5b4e6]">50% al iniciar · 50% al entregar</span>
            </div>

            {/* Always-included base as one clean horizontal bar (not 2 extra boxes!) */}
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-indigo-300/20 bg-[#120e36]/75 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-white">
                  Base incluida: Marca + Sello oficial + 4 redes abiertas
                </p>
                <p className="mt-0.5 text-xs text-[#b0bef0]">
                  Logo, sello para empaques/web, paleta y apertura de IG, FB espejo, TikTok y
                  YouTube
                </p>
              </div>
              <div className="shrink-0 sm:text-right tabular-nums">
                <p className="font-display text-base font-bold text-white">
                  {formatCOP(BASE_SETUP_COP)}
                </p>
                <p className="text-xs text-sky-300">~{formatUSD(BASE_SETUP_USD)}</p>
              </div>
            </div>

            {/* Choose Web Option A vs B */}
            <p className="mt-6 text-sm font-medium text-[#c6d0f5]">
              Elige cómo quieres tus páginas web:
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {WEB_OPTIONS.map((opt) => {
                const active = opt.id === selectedWebId;
                const optUsd =
                  opt.usdMin === opt.usdMax
                    ? formatUSD(opt.usdMin)
                    : `${formatUSD(opt.usdMin)} – ${formatUSD(opt.usdMax)}`;
                const optCop =
                  opt.copMin === opt.copMax
                    ? `~${formatCOP(opt.copMin)}`
                    : `~$${opt.copMin.toLocaleString('es-CO')} – $${opt.copMax.toLocaleString('es-CO')} COP`;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedWebId(opt.id)}
                    aria-pressed={active}
                    className={`flex h-full flex-col justify-between rounded-2xl p-6 text-left transition-all ${
                      active
                        ? 'panel-luminous-strong ring-2 ring-sky-400/85'
                        : 'panel-luminous opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-sky-300">{opt.label}</span>
                        {opt.recommended && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            Recomendada
                          </span>
                        )}
                      </div>

                      <h4 className="font-display mt-2.5 text-lg font-bold text-white">
                        {opt.title}
                      </h4>

                      <div className="mt-4 border-y border-indigo-300/15 py-3 tabular-nums">
                        <p className="font-display text-xl font-extrabold text-white">{optUsd}</p>
                        <p className="mt-0.5 text-xs font-medium text-sky-200">{optCop}</p>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-sm leading-snug text-[#cbd4f7]">
                        {opt.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Monthly Content Plan */}
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              2. Plan mensual de videos (en tu taller + 4 redes)
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {MONTHLY_PLANS.map((plan) => {
                const active = plan.id === selectedPlanId;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    aria-pressed={active}
                    className={`flex flex-col justify-between rounded-2xl p-6 text-left transition-all ${
                      active
                        ? 'panel-luminous-strong ring-2 ring-violet-400/85'
                        : 'panel-luminous opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-bold text-white">
                          {plan.name}
                        </span>
                        <span className="rounded-full border border-violet-300/30 bg-violet-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-violet-100">
                          {plan.tag}
                        </span>
                      </div>

                      <div className="mt-4 border-y border-indigo-300/15 py-3 tabular-nums">
                        <p className="font-display text-2xl font-extrabold text-white">
                          {formatCOP(plan.cop)}{' '}
                          <span className="text-xs font-normal text-[#b6c3ee]">/ mes</span>
                        </p>
                        <p className="mt-0.5 text-xs text-sky-200">
                          Aprox. {formatUSD(plan.usdApprox)} / mes
                        </p>
                      </div>

                      <p className="mt-4 text-sm font-semibold text-white">
                        {plan.videosPerMonth} videos originales · {plan.postsPerMonth} publicaciones
                        en tus 4 redes
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#c6d0f5]">
                        {plan.shootSummary}. Incluye guiones, dirección, edición y reporte mensual.
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Clean, calm sticky total */}
        <aside className="lg:sticky lg:top-24" aria-label="Resumen de inversión">
          <div className="panel-luminous-strong rounded-3xl p-7">
            <h3 className="font-display text-xl font-bold text-white">Tu resumen</h3>
            <p className="mt-1 text-xs text-[#aebce8]">
              Cambias las opciones a la izquierda y se actualiza aquí
            </p>

            <div className="hairline-glow my-6" />

            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium text-sky-200">
                  Pago único inicial (Marca + 4 redes + {webOption.label})
                </p>
                <p className="font-display mt-1.5 text-xl font-extrabold text-white tabular-nums">
                  {setupCopText}
                </p>
                <p className="mt-1 text-xs text-[#b6c3ee] tabular-nums">
                  {setupUsdText} · 50% al iniciar y 50% al entregar
                </p>
              </div>

              <div className="border-t border-indigo-300/15 pt-5">
                <p className="text-xs font-medium text-violet-200">
                  Mensualidad ({monthlyPlan.name})
                </p>
                <p className="font-display mt-1.5 text-2xl font-extrabold text-white tabular-nums">
                  {formatCOP(monthlyPlan.cop)}{' '}
                  <span className="text-sm font-normal text-[#b6c3ee]">/ mes</span>
                </p>
                <p className="mt-1 text-xs text-[#b6c3ee] tabular-nums">
                  Aprox. {formatUSD(monthlyPlan.usdApprox)} / mes · Publicidad hoy: $0 COP
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-specular mt-8 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enviar por WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
            </a>

            <p className="mt-3 text-center text-xs text-[#a5b4e6] tabular-nums">
              {STUDIO_NAME} · {WHATSAPP_DISPLAY}
            </p>
          </div>
        </aside>
      </div>

      {/* Short, clean footnote — zero walls of legal text */}
      <div className="mt-12 rounded-2xl border border-indigo-300/15 bg-[#0e0a2a]/60 px-6 py-5 text-sm leading-relaxed text-[#bcc6ef]">
        <p>
          <strong className="text-white">A tener en cuenta:</strong> el dominio{' '}
          <code className="text-sky-200">.com</code> (~$55.000–$65.000 COP/año), la comisión normal
          de la pasarela por cada venta y la impresión física de cajas/stickers van directo a tu
          nombre. Conversión aproximada con TRM de referencia ~$
          {TRM_REFERENCE.toLocaleString('es-CO')} COP/USD.
        </p>
      </div>
    </section>
  );
}
