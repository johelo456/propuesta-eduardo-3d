import { useEffect, useState } from 'react';
import { MeshGradient } from '@paper-design/shaders-react';

export function AmbientBackdrop() {
  const [mounted, setMounted] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    try {
      const canvas = document.createElement('canvas');
      const ctx =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setWebglReady(Boolean(ctx));
    } catch {
      setWebglReady(false);
    }

    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Rich midnight violet-to-sapphire CSS base fallback */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(95% 75% at 12% 8%, #281466 0%, #140e3c 44%, #0b1642 78%, #090822 100%)',
        }}
      />

      {/* Hardware-accelerated WebGL fluid mesh gradient */}
      {mounted && webglReady && (
        <div className="absolute inset-0 opacity-60">
          <MeshGradient
            style={{ width: '100%', height: '100%' }}
            colors={['#0d0826', '#2a136b', '#12296e', '#4c1d95', '#1d4ed8']}
            distortion={0.75}
            swirl={0.28}
            speed={reducedMotion ? 0 : 0.16}
            maxPixelCount={921600}
          />
        </div>
      )}

      {/* Luminous specular highlights in upper-left violet & mid-right cobalt */}
      <div
        className="absolute -top-36 -left-24 h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #9333ea 0%, rgba(147,51,234,0) 72%)',
        }}
      />
      <div
        className="absolute top-[28%] -right-32 h-[580px] w-[580px] rounded-full opacity-30 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #2563eb 0%, rgba(37,99,235,0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[-120px] left-[28%] h-[460px] w-[560px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #38bdf8 0%, rgba(56,189,248,0) 72%)',
        }}
      />

      {/* Soft depth vignette keeping text legibility crisp without turning matte black */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(125% 110% at 50% 35%, rgba(11, 7, 32, 0.08) 0%, rgba(9, 6, 28, 0.56) 100%)',
        }}
      />
    </div>
  );
}
