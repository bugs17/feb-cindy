export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 162C18 92 92 18 162 18"
        stroke="#6f1d27"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path
        d="M34 162C34 104 104 34 162 34"
        stroke="#c4a574"
        strokeWidth="1"
        opacity="0.8"
      />
      <path
        d="M28 78c18-8 28-28 24-46-18 6-34 22-24 46Z"
        fill="#6f1d27"
        opacity="0.85"
      />
      <path
        d="M78 28c8-18 28-28 46-24-6 18-22 34-46 24Z"
        fill="#9a3b46"
        opacity="0.9"
      />
      <circle cx="44" cy="44" r="4" fill="#c4a574" />
    </svg>
  );
}

export function Diamond({ className = "", gold = false }: { className?: string; gold?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`diamond-spin ${className}`} aria-hidden="true">
      <path
        d="M12 2L22 12L12 22L2 12Z"
        fill={gold ? "#c4a574" : "#6f1d27"}
        fillOpacity="0.85"
      />
    </svg>
  );
}

export function Leaf({ className = "", gold = false }: { className?: string; gold?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`leaf-sway ${className}`} aria-hidden="true">
      <path
        d="M12 3c6 4 9 10 8 16-6-1-12-6-16-12 6 0 12 0 16-4-3 2-6 3-8 0Z"
        fill={gold ? "#c4a574" : "#6f1d27"}
        fillOpacity="0.75"
      />
    </svg>
  );
}

export function Sparkle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`sparkle-twinkle ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <path
        d="M12 2C12 8 8 12 2 12C8 12 12 16 12 22C12 16 16 12 22 12C16 12 12 8 12 2Z"
        fill="#c4a574"
      />
    </svg>
  );
}

export function Ring({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`ring-spin ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="#c4a574" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="3" fill="#6f1d27" />
    </svg>
  );
}

export function Swirl({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 24"
      className={className}
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M4 18C16 18 18 6 32 6C46 6 48 18 76 18"
        fill="none"
        stroke="#c4a574"
        strokeWidth="1.2"
      />
      <circle cx="4" cy="18" r="2" fill="#6f1d27" />
      <path d="M70 12l6 6-6 6" fill="none" stroke="#6f1d27" strokeWidth="1.1" />
    </svg>
  );
}

export function DividerOrnament() {
  return (
    <div className="flex items-center justify-center gap-3 py-2" aria-hidden="true">
      <span className="gold-rule" />
      <Sparkle className="h-[22px] w-[22px]" />
      <span className="gold-rule" />
    </div>
  );
}

export function TitleFlourish({
  eyebrow,
  children,
  light = false,
}: {
  eyebrow?: string;
  children?: React.ReactNode;
  light?: boolean;
}) {
  const ink = light ? "text-gold-soft" : "text-maroon/55";
  const title = light ? "text-ivory" : "text-maroon";

  return (
    <div className="relative mb-8 text-center">
      <div className="pointer-events-none absolute -top-3 left-1/2 flex -translate-x-1/2 gap-8 opacity-50">
        <Leaf className="h-4 w-4 -rotate-45" gold />
        <Diamond className="h-2.5 w-2.5" gold />
        <Leaf className="h-4 w-4 rotate-45" gold />
      </div>
      {eyebrow ? (
        <p className={`font-cinzel mb-2 inline-flex items-center gap-2 text-[11px] tracking-[0.34em] uppercase ${ink}`}>
          <Diamond className="h-2 w-2" gold={light} />
          {eyebrow}
          <Diamond className="h-2 w-2" gold={light} />
        </p>
      ) : null}
      {children ? (
        <div className="mt-1 flex items-center justify-center gap-2">
          <Swirl className="h-5 w-16 opacity-80" />
          <h3 className={`font-script text-4xl leading-none ${title}`}>{children}</h3>
          <Swirl className="h-5 w-16 opacity-80" flip />
        </div>
      ) : null}
      <div className="mt-3">
        <DividerOrnament />
      </div>
    </div>
  );
}

export function TextFlourish({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center justify-center gap-2 ${className}`}>
      <Sparkle className="h-3.5 w-3.5 opacity-80" />
      {children}
      <Sparkle className="h-3.5 w-3.5 opacity-80" />
    </span>
  );
}

export function SectionDecor({
  tone = "cream",
}: {
  tone?: "cream" | "maroon";
}) {
  const gold = tone === "maroon";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <CornerFlourish className={`absolute top-2 left-1 h-14 w-14 ${gold ? "opacity-30" : "opacity-45"}`} />
      <CornerFlourish className={`absolute top-2 right-1 h-14 w-14 rotate-90 ${gold ? "opacity-30" : "opacity-45"}`} />
      <CornerFlourish className={`absolute bottom-2 left-1 h-14 w-14 -rotate-90 ${gold ? "opacity-30" : "opacity-45"}`} />
      <CornerFlourish className={`absolute right-1 bottom-2 h-14 w-14 rotate-180 ${gold ? "opacity-30" : "opacity-45"}`} />
      <Diamond className="absolute top-16 left-3 h-3 w-3 opacity-40" gold={gold} />
      <Diamond className="absolute top-24 right-4 h-2.5 w-2.5 opacity-35" gold />
      <Leaf className="absolute top-1/3 -left-1 h-8 w-8 -rotate-12 opacity-25" gold={gold} />
      <Leaf className="absolute top-1/2 -right-1 h-9 w-9 rotate-12 opacity-25" gold={gold} />
      <Ring className="absolute bottom-16 left-5 h-6 w-6 opacity-30" />
      <Ring className="absolute right-6 bottom-24 h-5 w-5 opacity-25" />
      <Sparkle className="absolute top-[18%] left-[18%] h-3 w-3 opacity-40" delay={0.2} />
      <Sparkle className="absolute top-[22%] right-[16%] h-2.5 w-2.5 opacity-35" delay={0.8} />
      <Sparkle className="absolute bottom-[20%] left-[22%] h-3 w-3 opacity-30" delay={1.4} />
      <span className="dust top-10 left-1/2 -translate-x-1/2" />
      <span className="dust bottom-10 left-[30%]" style={{ animationDelay: "0.6s" }} />
      <span className="dust right-[28%] bottom-14" style={{ animationDelay: "1.2s" }} />
      <span className="dust top-[42%] left-[12%]" style={{ animationDelay: "1.8s" }} />
      <span className="dust top-[58%] right-[14%]" style={{ animationDelay: "0.3s" }} />
    </div>
  );
}

export function Monogram({ letters }: { letters: string }) {
  return (
    <div className="relative mx-auto mt-4 grid h-28 w-28 place-items-center">
      <Sparkle className="absolute -top-3 left-1/2 h-4 w-4 -translate-x-1/2 opacity-80" />
      <Diamond className="absolute top-1/2 -left-5 h-3 w-3 -translate-y-1/2 opacity-70" gold />
      <Diamond className="absolute top-1/2 -right-5 h-3 w-3 -translate-y-1/2 opacity-70" gold />
      <div className="ring-spin absolute inset-0 rounded-full border border-gold/70" />
      <div className="ring-spin-reverse absolute inset-1.5 rounded-full border border-maroon/30" />
      <div className="absolute inset-3 rounded-full bg-gradient-to-br from-maroon to-maroon-deep shadow-lg" />
      <span className="relative font-script text-4xl text-gold-soft">{letters}</span>
    </div>
  );
}

export function WaxSeal() {
  return (
    <div className="seal-pulse relative grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-maroon-soft to-maroon-deep text-gold-soft shadow-lg">
      <div className="absolute inset-1 rounded-full border border-gold/40" />
      <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21s-7-4.6-7-10.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 7 3.8C19 16.4 12 21 12 21Z" />
      </svg>
    </div>
  );
}
