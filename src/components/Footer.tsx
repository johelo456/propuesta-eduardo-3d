import { MessageCircle, RotateCcw } from 'lucide-react';
import {
  CLIENT_NAME,
  STUDIO_NAME,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/proposal';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative mt-8 border-t border-indigo-300/15 bg-[#09061d]/75">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex items-center gap-4">
          <img
            src="./johelo-logo-white.png"
            alt={STUDIO_NAME}
            className="h-11 w-auto object-contain drop-shadow-[0_0_16px_rgba(139,92,246,0.5)]"
          />
          <div>
            <p className="font-display text-base font-bold text-white">{STUDIO_NAME}</p>
            <p className="text-xs text-[#9aa8dc]">
              Propuesta para {CLIENT_NAME} · {WHATSAPP_DISPLAY}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300/25 px-4 py-2 text-xs font-medium text-[#c6d0f5] transition hover:border-sky-300/50 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Repetir intro del logo
          </button>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/35 bg-violet-950/60 px-4 py-2 text-xs font-semibold text-white transition hover:border-sky-300/60 hover:bg-violet-900/70"
          >
            <MessageCircle className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            WhatsApp directo
          </a>
        </div>
      </div>
    </footer>
  );
}
