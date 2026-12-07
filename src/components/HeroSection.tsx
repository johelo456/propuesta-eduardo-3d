import { ArrowDownRight, Play } from 'lucide-react';
import { GlassIconReveal } from './LiquidGlassLogoReveal';
import { CLIENT_NAME, STUDIO_NAME } from '../data/proposal';

interface HeroSectionProps {
  onReplayIntro: () => void;
}

export function HeroSection({ onReplayIntro }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16">
        {/* Left: ultra-clear human opening */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-950/55 px-4 py-1.5 text-sm font-medium text-violet-100">
            Hola, {CLIENT_NAME} · Propuesta de {STUDIO_NAME}
          </p>

          <h1 className="font-display mt-7 text-4xl leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-[3.6rem]">
            Convirtamos tus impresiones 3D en una marca que vende sola
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#cfd8fa]">
            Creamos tu marca desde cero, grabamos videos entretenidos que la gente quiera compartir
            y montamos páginas rápidas donde te compran en segundos.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#idea"
              className="btn-specular inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white sm:text-base"
            >
              Ver cómo funciona
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#cotizacion"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-950/50 px-7 py-3.5 text-sm font-semibold text-indigo-100 transition hover:border-sky-300/60 hover:bg-indigo-900/60 hover:text-white sm:text-base"
            >
              Ir a precios
            </a>
          </div>
        </div>

        {/* Right: interactive Liquid Glass Logo tile (click to replay optical refraction!) */}
        <div className="mx-auto flex w-full max-w-[340px] flex-col items-center">
          <div className="panel-luminous-strong relative w-full overflow-hidden rounded-[2.25rem] p-3">
            <div className="relative h-[300px] w-full overflow-hidden rounded-[1.7rem] bg-[#0c0824]">
              <GlassIconReveal
                logo="./johelo-logo-white.png"
                look="dark"
                background="#0c0824"
                plateColor="#1e1557"
                logoColor="#c4b5fd"
                iconPlate={true}
                keepPlate={true}
                loop={false}
                speed={1.45}
                tileSize={196}
                logoScale={0.72}
                tuning={{ halo: 1.25, specular: 1.35, dispersion: 1.45 }}
                label={STUDIO_NAME}
                className="h-full w-full"
              />
            </div>

            <div className="flex items-center justify-between px-3 pt-4 pb-2">
              <div>
                <p className="font-display text-base font-bold text-white">{STUDIO_NAME}</p>
                <p className="text-xs text-[#aab8ea]">Toca el logo para repetir el efecto</p>
              </div>
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/30 bg-violet-950/65 px-3 py-1.5 text-xs font-medium text-violet-100 transition hover:border-sky-300/60 hover:text-white"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                Intro
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
