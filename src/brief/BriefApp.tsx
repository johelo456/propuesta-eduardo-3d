import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import {
  ADJECTIVE_OPTIONS,
  AVOID_OPTIONS,
  BriefAnswers,
  INITIAL_ANSWERS,
  JOHELO_EMAIL,
  JOHELO_WHATSAPP,
  NAME_STYLES,
  NICHE_OPTIONS,
  PALETTE_PRESETS,
  PRICE_RANGES,
  PRINTER_TYPES,
  SEAL_EXTRA_USES,
  SEAL_SIZES,
  STORAGE_KEY,
  buildFormattedSummary,
} from './briefData';

const TOTAL_STEPS = 9;

const STEP_LABELS = [
  'Nombre',
  'Taller',
  'Productos',
  'Personalidad',
  'Referencias',
  'Colores',
  'Sello 3D',
  'Top 3',
  'Toque final',
];

export function BriefApp() {
  const [answers, setAnswers] = useState<BriefAnswers>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_ANSWERS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage restrictions
    }
    return INITIAL_ANSWERS;
  });

  // 0 = bienvenida, 1..9 = preguntas, 10 = resumen y envío
  const [step, setStep] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [savedPing, setSavedPing] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      setSavedPing(true);
      const t = window.setTimeout(() => setSavedPing(false), 1200);
      return () => window.clearTimeout(t);
    } catch {
      return undefined;
    }
  }, [answers]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const toggleMulti = (
    field: 'printers' | 'niches' | 'adjectives' | 'avoidStyles' | 'sealUses',
    value: string,
    max?: number
  ) => {
    setAnswers((prev) => {
      const list = prev[field];
      if (list.includes(value)) {
        return { ...prev, [field]: list.filter((item) => item !== value) };
      }
      if (max && list.length >= max) {
        return prev;
      }
      return { ...prev, [field]: [...list, value] };
    });
  };

  const formattedSummary = useMemo(() => buildFormattedSummary(answers), [answers]);

  const whatsappUrl = useMemo(
    () => `https://wa.me/${JOHELO_WHATSAPP}?text=${encodeURIComponent(formattedSummary)}`,
    [formattedSummary]
  );

  const mailtoUrl = useMemo(
    () =>
      `mailto:${JOHELO_EMAIL}?subject=${encodeURIComponent(
        'Brief de Marca 3D — Eduardo y Zuri'
      )}&body=${encodeURIComponent(formattedSummary)}`,
    [formattedSummary]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback textarea selection
      const ta = document.createElement('textarea');
      ta.value = formattedSummary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([formattedSummary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Brief_Marca_Eduardo_y_Zuri.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (window.confirm('¿Seguro que quieres borrar todas las respuestas y empezar desde cero?')) {
      setAnswers(INITIAL_ANSWERS);
      setStep(0);
    }
  };

  const progressPercent = step === 0 ? 0 : step >= 10 ? 100 : Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#f4f6ff]">
      <AmbientBackdrop />

      {/* Clean fixed studio top bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-violet-300/15 bg-[#0c0824]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/25 bg-gradient-to-br from-violet-600/35 to-blue-600/35 p-1.5 shadow-[0_0_20px_-4px_rgba(139,92,246,0.65)]">
              <img
                src="../johelo-logo-white.png"
                alt="Johelo Studio"
                className="h-full w-auto object-contain"
              />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                Johelo Studio
              </p>
              <p className="text-[11px] text-[#aebce8]">Brief de marca · Eduardo y Zuri</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {step > 0 && step <= TOTAL_STEPS && (
              <span className="rounded-full border border-sky-300/25 bg-indigo-950/70 px-3 py-1 text-xs font-semibold text-sky-200 tabular-nums">
                {step} / {TOTAL_STEPS}
              </span>
            )}
            {step > 0 && step < 10 && (
              <button
                type="button"
                onClick={() => setStep(10)}
                className="text-xs font-medium text-[#c2ccf2] transition hover:text-white"
              >
                Ver resumen
              </button>
            )}
          </div>
        </div>

        {/* Continuous progress line */}
        <div className="h-[2px] w-full bg-indigo-950/80">
          <div
            className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-sky-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-5 pt-24 pb-16 sm:px-8">
        {/* STEP 0: WELCOME */}
        {step === 0 && (
          <section className="panel-luminous-strong rounded-[2rem] p-8 sm:p-11">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-950/60 px-3.5 py-1 text-xs font-semibold text-violet-100">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span>Solo 9 pasos rápidos · ~10 minutos</span>
            </div>

            <h1 className="font-display mt-6 text-3xl leading-[1.08] font-extrabold text-white sm:text-4xl">
              Hola Eduardo y Zuri, vamos a darle forma a su marca 3D
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#cfd8fa] sm:text-lg">
              Estas preguntas cortas me ayudan a diseñar su <strong className="text-white">logo</strong>,
              su <strong className="text-white">sello en relieve 3D</strong>, la paleta de colores y
              el estilo de sus 4 redes tal como ustedes lo imaginan.
            </p>

            <div className="mt-7 grid gap-3 rounded-2xl border border-indigo-300/20 bg-[#0d0928]/65 p-5 text-sm text-[#c6d0f5]">
              <p className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  Lo ideal es responderlo <strong className="text-white">los dos juntos</strong>{' '}
                  para que el diseño los represente a ambos desde el primer borrador.
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  Tus avances se <strong className="text-white">guardan solos</strong> en este
                  navegador si necesitas pausar.
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  Al final tocas un solo botón y todo me llega ordenado a mi WhatsApp.
                </span>
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-specular inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold text-white sm:text-base"
              >
                Comenzar brief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="../"
                className="text-xs font-medium text-[#a5b4e6] transition hover:text-white"
              >
                Volver a la propuesta
              </a>
            </div>
          </section>
        )}

        {/* STEPS 1..9: GUIDED QUESTION CARDS */}
        {step >= 1 && step <= TOTAL_STEPS && (
          <section className="space-y-5">
            {/* Step quick-jump pills */}
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Pasos del brief">
              {STEP_LABELS.map((label, idx) => {
                const n = idx + 1;
                const active = n === step;
                const done = n < step;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(n)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-[0_0_16px_rgba(99,102,241,0.6)]'
                        : done
                          ? 'border border-sky-300/30 bg-indigo-950/60 text-sky-200 hover:text-white'
                          : 'border border-indigo-300/15 bg-indigo-950/35 text-[#9aa8dc] hover:text-white'
                    }`}
                  >
                    {n}. {label}
                  </button>
                );
              })}
            </div>

            <div className="panel-luminous-strong rounded-[2rem] p-7 sm:p-10">
              {/* STEP 1: NAME */}
              {step === 1 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    1. Ideas para el nombre de la marca
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Sé que ya tienen algunas ideas sueltas. Escríbanlas aunque sean borrador para
                    ver por dónde va su gusto.
                  </p>

                  <label
                    htmlFor="name-ideas"
                    className="mt-6 block text-xs font-semibold text-sky-200"
                  >
                    ¿Qué nombres tienen en mente y qué les gusta de ellos?
                  </label>
                  <textarea
                    id="name-ideas"
                    rows={3}
                    value={answers.nameIdeas}
                    onChange={(e) => setAnswers({ ...answers, nameIdeas: e.target.value })}
                    placeholder="Ej. Nos suena algo corto como Forma3D, Zured, Taller Prisma... o todavía estamos dudando entre..."
                    className="mt-2 w-full rounded-2xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                  />

                  <p className="mt-6 text-xs font-semibold text-sky-200">
                    ¿En qué idioma o estilo les gustaría que sonara? (piensen en decirlo fácil en un
                    Live)
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {NAME_STYLES.map((opt) => {
                      const active = answers.nameStyle === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers({ ...answers, nameStyle: opt })}
                          aria-pressed={active}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                            active
                              ? 'border border-sky-300 bg-gradient-to-r from-violet-600/45 to-blue-600/45 text-white shadow-[0_0_20px_-6px_rgba(56,189,248,0.7)]'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/60 text-[#c6d0f5] hover:border-violet-300/45 hover:text-white'
                          }`}
                        >
                          <span>{opt}</span>
                          {active && <Check className="h-4 w-4 text-sky-300" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: WORKSHOP */}
              {step === 2 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    2. ¿Qué hay hoy en el taller?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Esto me ayuda a diseñar una marca que encaje perfecto con el acabado real de sus
                    piezas y planear la primera grabación.
                  </p>

                  <p className="mt-6 text-xs font-semibold text-sky-200">
                    ¿Qué tipo de impresión usan hoy? (pueden marcar varias)
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {PRINTER_TYPES.map((opt) => {
                      const active = answers.printers.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleMulti('printers', opt)}
                          aria-pressed={active}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                            active
                              ? 'border border-sky-300 bg-gradient-to-r from-violet-600/45 to-blue-600/45 text-white'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/60 text-[#c6d0f5] hover:border-violet-300/45 hover:text-white'
                          }`}
                        >
                          <span>{opt}</span>
                          {active && <Check className="h-4 w-4 text-sky-300" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>

                  <label
                    htmlFor="workshop-pieces"
                    className="mt-6 block text-xs font-semibold text-sky-200"
                  >
                    ¿Qué piezas ya tienen hechas o disfrutan más imprimir?
                  </label>
                  <textarea
                    id="workshop-pieces"
                    rows={3}
                    value={answers.workshopPieces}
                    onChange={(e) => setAnswers({ ...answers, workshopPieces: e.target.value })}
                    placeholder="Ej. Macetas, llaveros, figuras de anime, soportes para celular, organizadores..."
                    className="mt-2 w-full rounded-2xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                  />

                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-indigo-300/20 bg-indigo-950/45 p-3.5 text-xs text-[#c2ccf2]">
                    <Camera className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <span>
                      Tip: cuando envíen el resumen por WhatsApp al final, adjúntenme{' '}
                      <strong className="text-white">3 a 5 fotos rápidas</strong> de piezas que ya
                      tengan hechas y del espacio del taller.
                    </span>
                  </div>
                </div>
              )}

              {/* STEP 3: NICHES & PRICE */}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    3. ¿Qué tipos de productos les emocionan más?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Aunque todavía vamos a probar en redes qué se vende mejor, marquen las líneas
                    que más les gustaría explorar primero.
                  </p>

                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {NICHE_OPTIONS.map((opt) => {
                      const active = answers.niches.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleMulti('niches', opt)}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                            active
                              ? 'border border-sky-300 bg-gradient-to-r from-violet-600/45 to-blue-600/45 text-white'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/60 text-[#c6d0f5] hover:border-violet-300/45 hover:text-white'
                          }`}
                        >
                          <span>{opt}</span>
                          {active && (
                            <Check className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-6 text-xs font-semibold text-sky-200">
                    ¿En qué rango de precio piensan vender la mayoría de piezas?
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {PRICE_RANGES.map((opt) => {
                      const active = answers.priceRange === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers({ ...answers, priceRange: opt })}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium transition tabular-nums ${
                            active
                              ? 'border border-violet-300 bg-violet-600/40 text-white'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/60 text-[#c6d0f5] hover:border-violet-300/45 hover:text-white'
                          }`}
                        >
                          <span>{opt}</span>
                          {active && (
                            <Check className="h-4 w-4 shrink-0 text-violet-200" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: PERSONALITY */}
              {step === 4 && (
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                      4. Personalidad de la marca
                    </h2>
                    <span className="rounded-full border border-sky-300/30 bg-indigo-950/70 px-3 py-1 text-xs font-bold text-sky-200 tabular-nums">
                      {answers.adjectives.length} / 3 elegidas
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Si su marca fuera una persona, elijan exactamente{' '}
                    <strong className="text-white">3 palabras</strong> que definan cómo quieren que
                    la gente la sienta al verla.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {ADJECTIVE_OPTIONS.map((word) => {
                      const active = answers.adjectives.includes(word);
                      const disabled = !active && answers.adjectives.length >= 3;
                      return (
                        <button
                          key={word}
                          type="button"
                          disabled={disabled}
                          onClick={() => toggleMulti('adjectives', word, 3)}
                          aria-pressed={active}
                          className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                            active
                              ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-[0_0_20px_-4px_rgba(99,102,241,0.75)]'
                              : disabled
                                ? 'cursor-not-allowed border border-indigo-300/10 bg-[#0c0824]/40 text-[#5d6998]'
                                : 'border border-indigo-300/25 bg-[#0d0a29]/70 text-[#d0d9fa] hover:border-sky-300/60 hover:text-white'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>

                  {answers.adjectives.length === 3 && (
                    <p className="mt-5 text-xs text-emerald-300">
                      ¡Perfecto! Ya eligieron sus 3 palabras clave. (Toquen cualquiera si quieren
                      cambiarla).
                    </p>
                  )}
                </div>
              )}

              {/* STEP 5: REFERENCES YES / NO */}
              {step === 5 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    5. Qué estilos SÍ les gustan y cuáles NO
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Saber qué NO quieren ahorra muchísimo tiempo y asegura que el primer diseño ya
                    se sienta suyo.
                  </p>

                  <label
                    htmlFor="liked-brands"
                    className="mt-6 block text-xs font-semibold text-sky-200"
                  >
                    ¿Qué 2 o 3 marcas, cuentas o logos les encantan? (pueden ser de cualquier sector)
                  </label>
                  <textarea
                    id="liked-brands"
                    rows={3}
                    value={answers.likedBrands}
                    onChange={(e) => setAnswers({ ...answers, likedBrands: e.target.value })}
                    placeholder="Ej. @shopvictoriaessie, Nike, LEGO, Apple, marcas minimalistas, etc. (o nos mandan capturas por WhatsApp)"
                    className="mt-2 w-full rounded-2xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                  />

                  <p className="mt-6 text-xs font-semibold text-sky-200">
                    ¿Qué estilos prefieren evitar? (marquen los que apliquen)
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {AVOID_OPTIONS.map((opt) => {
                      const active = answers.avoidStyles.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleMulti('avoidStyles', opt)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                            active
                              ? 'border border-rose-300/70 bg-rose-950/65 text-rose-100'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/65 text-[#c6d0f5] hover:border-rose-300/45 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <label
                    htmlFor="avoid-notes"
                    className="mt-5 block text-xs font-semibold text-sky-200"
                  >
                    ¿Algún color, símbolo o detalle que definitivamente NO quieran ver?
                  </label>
                  <input
                    id="avoid-notes"
                    type="text"
                    value={answers.avoidNotes}
                    onChange={(e) => setAnswers({ ...answers, avoidNotes: e.target.value })}
                    placeholder="Ej. Nada de rosado chillón, no queremos muñequitos..."
                    className="mt-2 w-full rounded-xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                  />
                </div>
              )}

              {/* STEP 6: COLORS */}
              {step === 6 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    6. Sensación de colores
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    No necesitan saber códigos técnicos: toquen la familia visual que más les llame
                    la atención.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {PALETTE_PRESETS.map((pal) => {
                      const active = answers.paletteMood === pal.id;
                      return (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setAnswers({ ...answers, paletteMood: pal.id })}
                          aria-pressed={active}
                          className={`rounded-2xl p-4 text-left transition ${
                            active
                              ? 'border border-sky-300 bg-gradient-to-br from-violet-600/40 to-blue-600/35 ring-1 ring-sky-300/60'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/65 hover:border-violet-300/45'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-base font-bold text-white">
                              {pal.title}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {pal.swatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="h-4 w-4 rounded-full border border-white/25"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="mt-1.5 text-xs text-[#c2ccf2]">{pal.desc}</p>
                        </button>
                      );
                    })}
                  </div>

                  <label
                    htmlFor="fav-colors"
                    className="mt-6 block text-xs font-semibold text-sky-200"
                  >
                    ¿Hay algún color específico que los represente a los dos? (opcional)
                  </label>
                  <input
                    id="fav-colors"
                    type="text"
                    value={answers.favoriteColors}
                    onChange={(e) => setAnswers({ ...answers, favoriteColors: e.target.value })}
                    placeholder="Ej. Verde esmeralda, negro con dorado, morado y azul..."
                    className="mt-2 w-full rounded-xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                  />
                </div>
              )}

              {/* STEP 7: 3D RELIEF SEAL */}
              {step === 7 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    7. El sello oficial en relieve 3D
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Como el sello se va a imprimir directamente en relieve o marquilla sobre sus
                    piezas, necesito saber su tamaño aproximado para que siempre salga nítido en la
                    impresora.
                  </p>

                  <p className="mt-5 text-xs font-semibold text-sky-200">
                    ¿De qué tamaño mínimo iría la marquilla en una pieza?
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {SEAL_SIZES.map((sz) => {
                      const active = answers.sealSize === sz.id;
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => setAnswers({ ...answers, sealSize: sz.id })}
                          aria-pressed={active}
                          className={`rounded-xl p-4 text-left transition ${
                            active
                              ? 'border border-sky-300 bg-gradient-to-r from-violet-600/45 to-blue-600/40 text-white'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/65 text-[#c6d0f5] hover:border-violet-300/45'
                          }`}
                        >
                          <p className="font-display text-sm font-bold text-white">{sz.title}</p>
                          <p className="mt-1 text-xs leading-snug text-[#bcc6ef]">{sz.hint}</p>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-6 text-xs font-semibold text-sky-200">
                    ¿Dónde más piensan usar el sello?
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {SEAL_EXTRA_USES.map((use) => {
                      const active = answers.sealUses.includes(use);
                      return (
                        <button
                          key={use}
                          type="button"
                          onClick={() => toggleMulti('sealUses', use)}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition ${
                            active
                              ? 'border border-violet-300 bg-violet-600/35 text-white'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/60 text-[#c6d0f5] hover:text-white'
                          }`}
                        >
                          <span>{use}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 8: FIRST 3 PRODUCTS */}
              {step === 8 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    8. Sus 3 primeros productos para arrancar
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    Para alinear la marca con la primera tarde de grabación en el taller, anoten las
                    3 piezas con las que les gustaría empezar (si falta definir alguna, pueden dejar
                    su idea).
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="prod-1" className="block text-xs font-semibold text-sky-200">
                        Producto #1 (estrella principal)
                      </label>
                      <input
                        id="prod-1"
                        type="text"
                        value={answers.product1}
                        onChange={(e) => setAnswers({ ...answers, product1: e.target.value })}
                        placeholder="Ej. Maceta Monstera con hojas posavasos"
                        className="mt-1.5 w-full rounded-xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="prod-2" className="block text-xs font-semibold text-sky-200">
                        Producto #2
                      </label>
                      <input
                        id="prod-2"
                        type="text"
                        value={answers.product2}
                        onChange={(e) => setAnswers({ ...answers, product2: e.target.value })}
                        placeholder="Ej. Lámpara minimalista o accesorio de escritorio / auto"
                        className="mt-1.5 w-full rounded-xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="prod-3" className="block text-xs font-semibold text-sky-200">
                        Producto #3
                      </label>
                      <input
                        id="prod-3"
                        type="text"
                        value={answers.product3}
                        onChange={(e) => setAnswers({ ...answers, product3: e.target.value })}
                        placeholder="Ej. Fidget clicker ASMR o figura coleccionable"
                        className="mt-1.5 w-full rounded-xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 9: PERSONAL TOUCH */}
              {step === 9 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    9. Un toque personal para cerrar
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                    ¿Hay alguna historia, símbolo, iniciales de ustedes dos o detalle especial que
                    les gustaría que inspire la marca?
                  </p>

                  <label
                    htmlFor="personal-touch"
                    className="mt-6 block text-xs font-semibold text-sky-200"
                  >
                    Cualquier detalle o idea extra que quieran contarme
                  </label>
                  <textarea
                    id="personal-touch"
                    rows={4}
                    value={answers.personalTouch}
                    onChange={(e) => setAnswers({ ...answers, personalTouch: e.target.value })}
                    placeholder="Ej. Nos gustaría que tenga algo sutil de nuestras iniciales, o algo que recuerde crear desde cero, o prefiero que nos sorprendas..."
                    className="mt-2 w-full rounded-2xl border border-indigo-300/25 bg-[#0c0824]/75 px-4 py-3 text-sm text-white placeholder:text-[#7f8ec4] focus:border-sky-400 focus:outline-none"
                  />

                  <p className="mt-6 text-xs font-semibold text-sky-200">
                    ¿Respondieron estas preguntas los dos juntos?
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {[
                      'Sí, lo respondimos juntos Eduardo y Zuri',
                      'Por ahora respondió uno, luego lo revisamos juntos',
                    ].map((opt) => {
                      const active = answers.answeredTogether === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers({ ...answers, answeredTogether: opt })}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-xs font-medium transition ${
                            active
                              ? 'border border-emerald-300/70 bg-emerald-950/50 text-emerald-100'
                              : 'border border-indigo-300/20 bg-[#0d0a29]/60 text-[#c6d0f5] hover:text-white'
                          }`}
                        >
                          <span>{opt}</span>
                          {active && (
                            <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bottom Step Navigation */}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-indigo-300/15 pt-6">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300/25 px-5 py-2.5 text-sm font-medium text-[#c6d0f5] transition hover:border-sky-300/50 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Anterior
                </button>

                <span className="hidden text-xs text-[#8f9ed4] sm:inline">
                  {savedPing ? 'Guardado automáticamente' : `Paso ${step} de ${TOTAL_STEPS}`}
                </span>

                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="btn-specular inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
                >
                  {step === TOTAL_STEPS ? 'Revisar y enviar' : 'Siguiente'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* STEP 10: SUMMARY & EXTRACTION */}
        {step === 10 && (
          <section className="space-y-6">
            <div className="panel-luminous-strong rounded-[2rem] p-7 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-950/55 px-3.5 py-1 text-xs font-semibold text-emerald-200">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>¡Brief listo para enviar a Johelo Studio!</span>
              </div>

              <h1 className="font-display mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                Revisa tus respuestas y envíalas en un toque
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#c6d0f5]">
                Al darle clic al botón de WhatsApp se abrirá el chat con{' '}
                <strong className="text-white">Joel (Johelo Studio)</strong> con toda esta ficha ya
                escrita y ordenada. Ahí mismo puedes adjuntar las 3 a 5 fotos del taller.
              </p>

              {/* Primary & Secondary extraction actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-specular inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar respuestas por WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-300/25 bg-[#0e0a2a]/80 px-4 py-3 text-xs font-semibold text-white transition hover:border-sky-300/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                      ¡Resumen copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-sky-300" aria-hidden="true" />
                      Copiar texto completo
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-300/25 bg-[#0e0a2a]/80 px-4 py-3 text-xs font-semibold text-white transition hover:border-sky-300/60"
                >
                  <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  Descargar ficha (.txt)
                </button>

                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-300/25 bg-[#0e0a2a]/80 px-4 py-3 text-xs font-semibold text-white transition hover:border-sky-300/60"
                >
                  <Mail className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  Enviar por correo
                </a>
              </div>

              {/* Clean formatted preview of everything that will be extracted */}
              <div className="mt-8 rounded-2xl border border-indigo-300/20 bg-[#0a0720]/85 p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-sky-200">
                    Vista previa del brief completo
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-violet-200 underline underline-offset-4 hover:text-white"
                  >
                    Editar respuestas
                  </button>
                </div>
                <pre className="max-h-[360px] overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#d7dffa]">
                  {formattedSummary}
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-indigo-300/15 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(9)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b6c3ee] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Volver al paso 9
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9aa8dc] hover:text-rose-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Limpiar formulario
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
