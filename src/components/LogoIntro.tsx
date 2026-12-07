import { useEffect, useState } from 'react';
import { GlassIconReveal } from './LiquidGlassLogoReveal';
import { CLIENT_NAME, STUDIO_NAME } from '../data/proposal';

interface LogoIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export function LogoIntro({ visible, onComplete }: LogoIntroProps) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!visible) {
      setFadingOut(false);
      return;
    }

    // Misma cadencia exacta que Bodega Privada (~2.35 s de revelación + fade suave de 600 ms)
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 2350);

    const removeTimer = window.setTimeout(() => {
      onComplete();
    }, 2950);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [visible, onComplete]);

  const handleDismiss = () => {
    setFadingOut(true);
    window.setTimeout(onComplete, 420);
  };

  if (!visible) return null;

  return (
    <div
      data-testid="johelo-intro-splash"
      onClick={handleDismiss}
      role="dialog"
      aria-label={`Presentación de ${STUDIO_NAME}`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0824] transition-opacity duration-600 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Exacta animación Liquid Glass WebGL2 de Bodega Privada calibrada a morado/azul */}
      <GlassIconReveal
        logo="./johelo-logo-white.png"
        look="dark"
        background="#0C0824"
        plateColor="#1B134F"
        logoColor="#A78BFA"
        iconPlate={true}
        keepPlate={false}
        loop={false}
        speed={1.52}
        tileSize={248}
        logoScale={0.74}
        tuning={{ halo: 1.25, specular: 1.35, dispersion: 1.45 }}
        label={STUDIO_NAME}
        onComplete={() => setFadingOut(true)}
        className="h-full w-full"
      />

      {/* Firma limpia abajo durante la entrada */}
      <div className="pointer-events-none absolute bottom-14 flex flex-col items-center text-center">
        <p className="font-display text-lg font-bold tracking-tight text-white">
          {STUDIO_NAME}
        </p>
        <p className="mt-0.5 text-xs text-[#b9c4ef]">
          Propuesta preparada para {CLIENT_NAME}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleDismiss();
        }}
        className="absolute right-6 bottom-6 rounded-full border border-indigo-300/25 bg-[#120d36]/80 px-4 py-1.5 text-xs font-medium text-indigo-100/85 backdrop-blur-md transition hover:border-sky-300/60 hover:text-white"
      >
        Saltar intro
      </button>
    </div>
  );
}
