import { ArrowUpRight } from 'lucide-react';
import { STUDIO_NAME } from '../data/proposal';

const NAV_LINKS = [
  { href: '#idea', label: 'La idea' },
  { href: '#demo-3d', label: 'Ejemplo 3D' },
  { href: '#trabajo', label: 'Cómo trabajamos' },
  { href: '#pauta', label: 'Publicidad' },
  { href: '#cotizacion', label: 'Precios' },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-violet-300/15 bg-[#0c0824]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="group flex items-center gap-3 rounded-lg"
          aria-label={STUDIO_NAME}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/25 bg-gradient-to-br from-violet-600/35 to-blue-600/35 p-1.5 shadow-[0_0_20px_-4px_rgba(139,92,246,0.65)] transition group-hover:border-sky-300/55">
            <img
              src="./johelo-logo-white.png"
              alt={STUDIO_NAME}
              className="h-full w-auto object-contain"
            />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white">
            {STUDIO_NAME}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#cdd7fa] transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#cotizacion"
          className="btn-specular inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white sm:text-sm"
        >
          Ver precios
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
