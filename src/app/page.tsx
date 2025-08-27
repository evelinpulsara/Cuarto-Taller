"use client";

import { useMemo, useState } from "react";

/* ———————————————————————————————————————
   Page (panel de Appearance, estilo figma del profe)
——————————————————————————————————————— */
export default function Page() {
  const [language, setLanguage] = useState("English");
  const [theme, setTheme] = useState<"Auto" | "Light" | "Dark">("Light");
  const [accent, setAccent] = useState<AccentKey>("purple");
  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hqPhoto, setHqPhoto] = useState(false);

  const accentUI = useMemo(() => ACCENTS[accent], [accent]);

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-6">
      <main className="w-full max-w-[640px] rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,.08)] border border-neutral-200 p-6 sm:p-7 font-sans">
        {/* Header */}
        <header className="mb-4">
          <h2 className="text-xl font-semibold tracking-tight">Appearance</h2>
          <p className="text-sm text-neutral-500">
            Set or customize your preferences for the system
          </p>
        </header>

        <div className="space-y-6 divide-y divide-neutral-200">
          {/* Language */}
          <section className="pt-2">
            <label className="block text-sm font-medium mb-2">Language</label>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-neutral-500">Select the language of the platform</span>
              <div className="relative inline-flex">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="appearance-none w-48 sm:w-56 rounded-lg border border-neutral-300 bg-white px-3 py-2 pr-9 text-sm leading-5 outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option>English</option>
                  <option>Español</option>
                  <option>Français</option>
                  <option>Deutsch</option>
                </select>
                {/* caret */}
                <svg
                  aria-hidden
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400"
                >
                  <path d="M6 8l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </section>

          {/* Theme */}
          <section className="pt-6">
            <div className="mb-2">
              <p className="text-sm font-medium">Interface theme</p>
              <p className="text-xs text-neutral-500">
                Customize your application appearance
              </p>
            </div>

            <ul className="grid grid-cols-3 gap-4">
              {(["Auto", "Light", "Dark"] as const).map((t) => (
                <li key={t}>
                  <button
                    onClick={() => setTheme(t)}
                    className={[
                      "w-full rounded-xl border-2 p-3 text-xs font-medium transition",
                      theme === t ? "border-violet-500" : "border-neutral-200 hover:border-neutral-300",
                    ].join(" ")}
                  >
                    <ThemeMock t={t} />
                    <span className="mt-2 block text-center">{t}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Accent color */}
          <section className="pt-6">
            <p className="text-sm font-medium mb-2">Accent color</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-neutral-500">Pick your platform's main color</span>
              <ul className="flex gap-3">
                {(Object.keys(ACCENTS) as AccentKey[]).map((k) => (
                  <li key={k}>
                    <button
                      aria-label={`${k} accent`}
                      onClick={() => setAccent(k)}
                      className={[
                        "size-6 rounded-full border-2 flex items-center justify-center relative transition overflow-hidden",
                        accent === k ? "border-neutral-900" : "border-transparent",
                      ].join(" ")}
                      style={{ backgroundColor: ACCENTS[k].dot }}
                    >
                      {accent === k && (
                        <span
                          className="w-2.5 h-2.5 rounded-full bg-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shadow-sm pointer-events-none"
                          style={{ boxShadow: '0 0 0 2px rgba(0,0,0,0.04)' }}
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="pt-6 space-y-4">
            <Toggle
              label="Reduce motion"
              icon={<SparklesIcon />}
              enabled={reduceMotion}
              onChange={setReduceMotion}
              accent={accentUI.switch}
            />
            <Toggle
              label="Auto play"
              icon={<PlayIcon />}
              enabled={autoPlay}
              onChange={setAutoPlay}
              accent={accentUI.switch}
            />
            <Toggle
              label="High quality photo"
              icon={<PhotoIcon />}
              enabled={hqPhoto}
              onChange={setHqPhoto}
              accent={accentUI.switch}
            />
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex items-center justify-between">
          <button className="text-sm text-neutral-500 hover:text-neutral-700">
            Reset to default
          </button>

          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-lg border border-neutral-300 text-sm hover:bg-neutral-100">
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm text-white shadow-inner"
              style={{
                background:
                  "linear-gradient(135deg, #6F56FF 0%, #6B38FF 100%)",
              }}
            >
              Save Preferences
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ———————————————————————————————————————
   Components
——————————————————————————————————————— */
function Toggle({
  label,
  icon,
  enabled,
  onChange,
  accent,
}: {
  label: string;
  icon: React.ReactNode;
  enabled: boolean;
  onChange: (v: boolean) => void;
  accent: string;
}) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="inline-flex items-center gap-2 text-sm">
        {icon}
        {label}
      </span>

      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={[
          "relative h-6 w-11 rounded-full transition-colors overflow-hidden",
          enabled ? "" : "bg-neutral-300",
        ].join(" ")}
        style={{ backgroundColor: enabled ? accent : undefined }}
        aria-pressed={enabled}
      >
        <span
          className={[
            "absolute top-1/2 left-0 w-5 h-5 rounded-full bg-white shadow pointer-events-none transition-transform",
            enabled ? "translate-x-[22px] -translate-y-1/2" : "translate-x-[2px] -translate-y-1/2"
          ].join(" ")}
        />
      </button>
    </label>
  );
}

function ThemeMock({ t }: { t: "Auto" | "Light" | "Dark" }) {
  // mini-mockups que se ven como en la imagen
  if (t === "Light")
    return (
      <figure className="rounded-lg bg-white border border-neutral-200 p-2 h-20 grid grid-rows-3">
        <div className="h-3 rounded bg-neutral-200" />
        <div className="h-3 rounded bg-neutral-100" />
        <div className="h-3 rounded bg-neutral-200" />
      </figure>
    );
  if (t === "Dark")
    return (
      <figure className="rounded-lg bg-[#2B2263] p-2 h-20 grid grid-rows-3">
        <div className="h-3 rounded bg-[#4537A7]" />
        <div className="h-3 rounded bg-[#392E85]" />
        <div className="h-3 rounded bg-[#4537A7]" />
      </figure>
    );
  // Auto
  return (
    <figure className="relative rounded-lg overflow-hidden h-20 border border-neutral-200">
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-0 opacity-70" style={{ background: "linear-gradient(135deg,#DCD6FF 0%,#6C38FF 100%)" }} />
      <div className="absolute inset-0 backdrop-blur-[1px]" />
    </figure>
  );
}

/* ———————————————————————————————————————
   Icons (inline SVG para no meter libs)
——————————————————————————————————————— */
function SparklesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-500">
      <path d="M12 3l1.6 3.9L18 8.5l-3.9 1.6L12 14l-1.6-3.9L6.5 8.5l3.9-1.6L12 3zM5 16l.8 2L8 18.8 6 19.6l-.8 2-.8-2-2-.8 2-.8L5 16zM18 14l.9 2.1 2.1.9-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14z" fill="currentColor" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-500">
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  );
}

function PhotoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-500">
      <rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="12" r="2.2" fill="currentColor" />
      <path d="M21 16l-4.5-4.5L12 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ———————————————————————————————————————
   Accent system (mismos colores de la captura)
——————————————————————————————————————— */
type AccentKey = "red" | "orange" | "yellow" | "green" | "blue" | "purple";

const ACCENTS: Record<
  AccentKey,
  { dot: string; switch: string }
> = {
  red: { dot: "#FF6B6B", switch: "#F05252" },
  orange: { dot: "#FFA24C", switch: "#FB923C" },
  yellow: { dot: "#FFD54A", switch: "#F59E0B" },
  green: { dot: "#4ADE80", switch: "#22C55E" },
  blue: { dot: "#60A5FA", switch: "#3B82F6" },
  purple: { dot: "#8B5CF6", switch: "#7C3AED" }, // default de la UI
};
