import { Suspense, useEffect, useState } from 'react';
import {
  Check,
  CreditCard,
  MessageCircle,
  Move3d,
  Palette,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';
import { MonsteraPot3D } from './MonsteraPot3D';

interface Swatch {
  id: string;
  name: string;
  potHex: string;
  glowHex: string;
  bgTop: string;
  bgBottom: string;
  btnGrad: string;
}

const SWATCHES: Swatch[] = [
  {
    id: 'esmeralda',
    name: 'Esmeralda',
    potHex: '#158059',
    glowHex: '#34d399',
    bgTop: '#0d4a36',
    bgBottom: '#061a16',
    btnGrad: 'linear-gradient(120deg, #10b981 0%, #06b6d4 100%)',
  },
  {
    id: 'violeta',
    name: 'Violeta',
    potHex: '#7c3aed',
    glowHex: '#c084fc',
    bgTop: '#3b1578',
    bgBottom: '#110726',
    btnGrad: 'linear-gradient(120deg, #9333ea 0%, #3b82f6 100%)',
  },
  {
    id: 'cobalto',
    name: 'Azul',
    potHex: '#2563eb',
    glowHex: '#38bdf8',
    bgTop: '#14317a',
    bgBottom: '#071029',
    btnGrad: 'linear-gradient(120deg, #2563eb 0%, #06b6d4 100%)',
  },
  {
    id: 'rubi',
    name: 'Terracota',
    potHex: '#dc4f3b',
    glowHex: '#fb923c',
    bgTop: '#5c1d18',
    bgBottom: '#1b090b',
    btnGrad: 'linear-gradient(120deg, #ef4444 0%, #f59e0b 100%)',
  },
];

const SIZES = [
  { id: 'X1', label: 'X1', cm: '14 cm', scale: 0.88, demoPrice: '$55.000 COP' },
  { id: 'X2', label: 'X2', cm: '18 cm', scale: 1.0, demoPrice: '$75.000 COP' },
  { id: 'X3', label: 'X3', cm: '24 cm', scale: 1.13, demoPrice: '$98.000 COP' },
];

export function FunnelAndDemoSection() {
  const [selectedSize, setSelectedSize] = useState(SIZES[1]);
  const [selectedSwatch, setSelectedSwatch] = useState(SWATCHES[0]);
  const [engraving, setEngraving] = useState('');
  const [detachedCoasters, setDetachedCoasters] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleSimulatedBuy = () => {
    setCheckoutNotice(true);
    window.setTimeout(() => setCheckoutNotice(false), 3800);
  };

  return (
    <section id="demo-3d" className="relative mx-auto max-w-5xl scroll-mt-20 px-5 py-24 sm:px-8">
      <div className="hairline-glow mb-20" />

      <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        {/* Left: super clear, plain-Spanish explanation */}
        <div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Así compraría tu cliente en menos de un minuto
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#cfd8fa]">
            Imagina que subimos un video entretenido de una maceta 3D cuyas hojas se vuelven
            posavasos. A la gente le encanta en el momento: si toca el link, llega directo a una
            página como esta.
          </p>

          <ul className="mt-9 space-y-6">
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-950/65 text-sky-300">
                <Palette className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Elige tamaño, color y un texto corto
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#c6d0f5]">
                  Pruébalo en el celular de al lado: cambia el tamaño, el color o desmonta las hojas
                  posavasos.
                </p>
              </div>
            </li>

            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-950/65 text-violet-300">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Paga de una vez y deja su dirección
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#c6d0f5]">
                  Con pasarela local (Wompi, Bold, Mercado Pago o Nequi/PSE) te entra el pedido ya
                  pago, sin largas conversaciones.
                </p>
              </div>
            </li>

            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-950/65 text-emerald-300">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  ¿Quiere otra pieza personalizada? Va a tu WhatsApp
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#c6d0f5]">
                  Un botón aparte le permite cotizar algo único contigo directamente. Y en tus Lives
                  puedes aprovechar estas mismas páginas.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right: Interactive Mobile Landing Page Mockup with live rotating 3D Monstera Pot */}
        <div className="flex flex-col items-center">
          <div className="mb-3.5 flex flex-wrap items-center justify-center gap-2 text-xs text-[#b8c4ef]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-indigo-950/75 px-3 py-1 font-medium text-sky-200">
              <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
              Arrastra para girar en 3D
            </span>
            <button
              type="button"
              onClick={() => setDetachedCoasters((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/35 bg-violet-950/80 px-3 py-1 font-semibold text-violet-100 transition hover:border-sky-300/60 hover:bg-violet-900/80"
            >
              {detachedCoasters ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Armar maceta
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  Ver hojas posavasos
                </>
              )}
            </button>
          </div>

          {/* iPhone Hardware Frame */}
          <div
            className="relative w-full max-w-[348px] rounded-[3rem] border-[6px] border-[#2a2f4f] bg-[#070914] p-2.5 shadow-[0_36px_80px_-20px_rgba(3,4,22,0.92),0_0_60px_-16px_rgba(56,189,248,0.34)]"
            aria-label="Ejemplo interactivo de landing page móvil con modelo 3D"
          >
            <div className="pointer-events-none absolute top-4 left-1/2 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />

            <div className="relative overflow-hidden rounded-[2.4rem] bg-[#091517]">
              <div className="relative z-20 flex items-center justify-between bg-white px-4 pt-7 pb-2 text-[11px] font-medium text-slate-900">
                <span className="text-slate-600">Cerrar</span>
                <span className="font-semibold tracking-tight text-slate-900">
                  tumarca3d.com/maceta
                </span>
                <span className="inline-flex items-center gap-1 text-sky-600">
                  <Share2 className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>

              <div
                className="relative flex flex-col items-center px-4 pt-4 pb-5 transition-colors duration-500"
                style={{
                  background: `radial-gradient(95% 65% at 50% 24%, ${selectedSwatch.bgTop} 0%, ${selectedSwatch.bgBottom} 82%)`,
                }}
              >
                <div className="relative z-10 text-center">
                  <p className="font-poster text-[1.65rem] leading-[0.95] font-extrabold tracking-wide text-white uppercase drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
                    MACETA EXCLUSIVA
                    <br />
                    MONSTERA POSAVASOS
                  </p>
                </div>

                {/* Live 3D Stage */}
                <div className="relative mt-1 h-[260px] w-full">
                  <div
                    className="font-poster pointer-events-none absolute inset-0 flex items-center justify-center text-[4.7rem] leading-none font-extrabold tracking-tight uppercase opacity-22 select-none"
                    style={{ color: selectedSwatch.glowHex }}
                    aria-hidden="true"
                  >
                    MONSTERA
                  </div>

                  <div
                    className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl transition-colors duration-500"
                    style={{ backgroundColor: selectedSwatch.glowHex }}
                  />

                  <div className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing">
                    <Suspense
                      fallback={
                        <div className="flex h-full items-center justify-center text-xs text-white/70">
                          Cargando modelo 3D...
                        </div>
                      }
                    >
                      <MonsteraPot3D
                        potColor={selectedSwatch.potHex}
                        accentGlow={selectedSwatch.glowHex}
                        scaleFactor={selectedSize.scale}
                        detachedCoasters={detachedCoasters}
                        reducedMotion={reducedMotion}
                      />
                    </Suspense>
                  </div>

                  {engraving.trim() && (
                    <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/25 bg-black/55 px-3 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
                      Grabado: “{engraving.trim()}”
                    </div>
                  )}
                </div>

                {/* Size & Color Controls */}
                <div className="relative z-10 mt-1 grid w-full grid-cols-[1.25fr_0.95fr] items-center gap-3">
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-2.5 backdrop-blur-md">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] font-semibold text-white">Tamaño</span>
                      <span className="text-[10px] text-white/75 tabular-nums">
                        {selectedSize.cm}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {SIZES.map((sz) => {
                        const active = sz.id === selectedSize.id;
                        return (
                          <button
                            key={sz.id}
                            type="button"
                            onClick={() => setSelectedSize(sz)}
                            className={`rounded-xl py-1.5 text-xs font-bold transition ${
                              active
                                ? 'bg-white text-slate-950 shadow-sm'
                                : 'bg-black/30 text-white/80 hover:bg-black/45 hover:text-white'
                            }`}
                          >
                            {sz.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col items-start pl-1">
                    <span className="text-[11px] font-semibold text-white">
                      Color · {selectedSwatch.name}
                    </span>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      {SWATCHES.map((sw) => {
                        const active = sw.id === selectedSwatch.id;
                        return (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() => setSelectedSwatch(sw)}
                            aria-label={`Elegir color ${sw.name}`}
                            className="relative h-6 w-6 rounded-full transition-transform hover:scale-110"
                            style={{
                              backgroundColor: sw.potHex,
                              boxShadow: active
                                ? `0 0 0 2px #ffffff, 0 0 14px ${sw.glowHex}`
                                : '0 0 0 1px rgba(255,255,255,0.28)',
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-2.5 w-full">
                  <label htmlFor="demo-engraving" className="sr-only">
                    Escritura opcional
                  </label>
                  <input
                    id="demo-engraving"
                    type="text"
                    maxLength={18}
                    value={engraving}
                    onChange={(e) => setEngraving(e.target.value)}
                    placeholder="Texto corto opcional (ej. Mi Casa)"
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-1.5 text-[11px] text-white placeholder:text-white/55 focus:border-white/45 focus:outline-none"
                  />
                </div>

                <p className="relative z-10 mt-3 text-center text-[11px] leading-relaxed text-white/85">
                  Maceta decorativa cuyas hojas son posavasos reales ·{' '}
                  <strong className="font-semibold text-white tabular-nums">
                    {selectedSize.demoPrice}
                  </strong>
                </p>

                <button
                  type="button"
                  onClick={handleSimulatedBuy}
                  className="relative z-10 mt-3.5 flex w-[86%] items-center justify-center gap-2 rounded-full py-3 font-display text-base font-extrabold tracking-wide text-white uppercase shadow-[0_12px_28px_-6px_rgba(0,0,0,0.6),0_1px_0_rgba(255,255,255,0.45)_inset] transition hover:brightness-110 active:scale-[0.99]"
                  style={{ background: selectedSwatch.btnGrad }}
                >
                  {checkoutNotice ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Aquí pasaría al pago en 1 clic
                    </>
                  ) : (
                    'COMPRAR'
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSimulatedBuy}
                  className="relative z-10 mt-3 text-[11px] text-white/80 underline decoration-white/45 underline-offset-4 transition hover:text-white"
                >
                  Cotizar otro producto o diseño específico
                </button>
              </div>
            </div>
          </div>

          <p className="mt-4 max-w-xs text-center text-xs leading-relaxed text-[#a0aee0]">
            Esto es solo un ejemplo interactivo. Tus páginas reales llevarán tu marca y tus
            productos.
          </p>
        </div>
      </div>
    </section>
  );
}
