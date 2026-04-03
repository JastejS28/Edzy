import Link from "next/link";
import type { ReactNode } from "react";

type IconName = "burger" | "fries" | "pizza" | "samosa" | "sandwich" | "cold-drink";

const svgIcons: Record<IconName, (size: number) => ReactNode> = {
  burger: (s) => (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <ellipse cx="40" cy="22" rx="30" ry="14" fill="#D97706" />
      <ellipse cx="40" cy="20" rx="28" ry="11" fill="#F59E0B" />
      <ellipse cx="31" cy="17" rx="3" ry="1.5" fill="#FBBF24" transform="rotate(-15 31 17)" />
      <ellipse cx="42" cy="14" rx="3" ry="1.5" fill="#FBBF24" transform="rotate(10 42 14)" />
      <ellipse cx="52" cy="18" rx="3" ry="1.5" fill="#FBBF24" transform="rotate(-5 52 18)" />
      <rect x="10" y="32" width="60" height="6" rx="3" fill="#22C55E" />
      <rect x="12" y="38" width="56" height="5" rx="2.5" fill="#EF4444" />
      <rect x="9" y="43" width="62" height="10" rx="4" fill="#92400E" />
      <path d="M10 53 L70 53 L73 58 L7 58 Z" fill="#FCD34D" />
      <ellipse cx="40" cy="60" rx="31" ry="10" fill="#D97706" />
      <ellipse cx="40" cy="58" rx="31" ry="8" fill="#F59E0B" />
    </svg>
  ),
  fries: (s) => (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <rect x="18" y="10" width="8" height="34" rx="4" fill="#FBBF24" />
      <rect x="28" y="6" width="8" height="38" rx="4" fill="#F59E0B" />
      <rect x="38" y="8" width="8" height="36" rx="4" fill="#FBBF24" />
      <rect x="48" y="12" width="8" height="32" rx="4" fill="#FCD34D" />
      <path d="M13 44 L67 44 L62 72 H18 Z" fill="#DC2626" />
      <path d="M13 44 L19 50 L61 50 L67 44 Z" fill="#EF4444" />
      <rect x="32" y="53" width="16" height="3" rx="1.5" fill="#FCA5A5" />
    </svg>
  ),
  pizza: (s) => (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <path d="M40 8 L72 68 H8 Z" fill="#D97706" />
      <path d="M40 16 L66 63 H14 Z" fill="#DC2626" />
      <path d="M40 22 L62 60 H18 Z" fill="#FCD34D" />
      <circle cx="40" cy="36" r="5" fill="#B91C1C" />
      <circle cx="30" cy="50" r="4" fill="#B91C1C" />
      <circle cx="50" cy="50" r="4" fill="#B91C1C" />
      <circle cx="36" cy="44" r="2" fill="#FEF08A" opacity="0.7" />
      <circle cx="46" cy="38" r="1.5" fill="#FEF08A" opacity="0.7" />
    </svg>
  ),
  samosa: (s) => (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <path d="M40 8 L68 65 H12 Z" fill="#D97706" />
      <path d="M40 8 L68 65" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 8 L12 65" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 15 L58 58" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <path d="M40 15 L22 58" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="12" y1="65" x2="68" y2="65" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="38" r="2" fill="#FEF08A" />
      <circle cx="34" cy="50" r="1.5" fill="#FEF08A" />
      <circle cx="46" cy="50" r="1.5" fill="#FEF08A" />
    </svg>
  ),
  sandwich: (s) => (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <rect x="8" y="14" width="64" height="12" rx="6" fill="#F59E0B" />
      <rect x="8" y="14" width="64" height="8" rx="5" fill="#FBBF24" />
      <rect x="6" y="26" width="68" height="6" rx="3" fill="#16A34A" />
      <path d="M6 28 Q20 24 34 28 Q48 32 62 28 Q70 26 74 28 L74 32 L6 32 Z" fill="#22C55E" />
      <rect x="8" y="32" width="64" height="9" rx="3" fill="#D97706" />
      <rect x="8" y="41" width="64" height="6" rx="3" fill="#EF4444" />
      <line x1="40" y1="41" x2="40" y2="47" stroke="#B91C1C" strokeWidth="1" />
      <line x1="27" y1="41" x2="27" y2="47" stroke="#B91C1C" strokeWidth="1" />
      <line x1="53" y1="41" x2="53" y2="47" stroke="#B91C1C" strokeWidth="1" />
      <path d="M7 47 L73 47 L76 52 L4 52 Z" fill="#FCD34D" />
      <rect x="8" y="52" width="64" height="12" rx="6" fill="#D97706" />
      <rect x="8" y="56" width="64" height="8" rx="5" fill="#F59E0B" />
    </svg>
  ),
  "cold-drink": (s) => (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <rect x="52" y="6" width="5" height="36" rx="2.5" fill="#EF4444" />
      <rect x="53.5" y="6" width="2" height="36" rx="1" fill="#FCA5A5" />
      <path d="M15 28 L20 72 H60 L65 28 Z" fill="#0EA5E9" />
      <rect x="13" y="22" width="54" height="8" rx="4" fill="#38BDF8" />
      <rect x="23" y="40" width="12" height="10" rx="2" fill="white" opacity="0.3" />
      <rect x="38" y="38" width="11" height="11" rx="2" fill="white" opacity="0.3" />
      <rect x="29" y="52" width="13" height="9" rx="2" fill="white" opacity="0.25" />
      <rect x="20" y="30" width="5" height="30" rx="2.5" fill="white" opacity="0.15" />
      <ellipse cx="40" cy="22" rx="27" ry="5" fill="#7DD3FC" />
    </svg>
  ),
};

function FoodIcon({
  name,
  animClass,
  size = 100,
}: {
  name: IconName;
  animClass: string;
  size?: number;
}) {
  return (
    <div className={`${animClass} cursor-pointer transition-transform duration-300 hover:scale-125 hover:drop-shadow-[0_0_14px_rgba(234,88,12,0.4)] drop-shadow-lg`}>
      {svgIcons[name](size)}
    </div>
  );
}

function FoodIconsLeft() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 md:gap-10">
      <FoodIcon name="burger" animClass="anim-float-1" size={110} />
      <FoodIcon name="fries" animClass="anim-float-3" size={95} />
      <FoodIcon name="samosa" animClass="anim-float-5" size={100} />
    </div>
  );
}

function FoodIconsRight() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 md:gap-10">
      <FoodIcon name="pizza" animClass="anim-float-2" size={110} />
      <FoodIcon name="sandwich" animClass="anim-float-4" size={95} />
      <FoodIcon name="cold-drink" animClass="anim-float-6" size={100} />
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="relative -my-8 min-h-screen overflow-hidden bg-[#faf8f5] px-4">
      <div className="relative z-10 flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-8 py-12 md:mx-auto md:flex-row md:gap-12 lg:gap-20">
        <div className="hidden sm:flex">
          <FoodIconsLeft />
        </div>

        <div className="flex max-w-lg flex-1 flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-md border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-orange-700">
            🍽️ Your Campus Kitchen
          </span>

          <h1 className="text-6xl font-black leading-none tracking-tight text-orange-600 sm:text-7xl lg:text-8xl">
            Food
            <br />
            Canteen
          </h1>

          <div className="h-1 w-16 rounded-full bg-orange-500" />

          <p className="max-w-xs text-base font-medium leading-relaxed text-stone-500 sm:text-lg">
            Hot food, happy students. Order in seconds - pick up in minutes.
          </p>

          <Link
            href="/register"
            className="mt-2 inline-flex items-center gap-2 rounded-md bg-orange-600 px-8 py-3.5 text-base font-semibold tracking-wide text-white shadow-md transition-all duration-200 hover:bg-orange-700 hover:shadow-lg active:scale-95"
          >
            Explore Menu <span>→</span>
          </Link>

          <div className="mt-1 flex flex-wrap justify-center gap-3">
            {[
              { icon: "⚡", label: "Super Fast" },
              { icon: "😋", label: "Always Fresh" },
              { icon: "💸", label: "Student Friendly" },
            ].map(({ icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-600 shadow-sm"
              >
                {icon} {label}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden sm:flex">
          <FoodIconsRight />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-0 right-0 flex justify-around px-4 sm:hidden">
        <div className="anim-float-1 drop-shadow-lg">
          <svg width="54" height="54" viewBox="0 0 80 80" fill="none">
            <ellipse cx="40" cy="22" rx="30" ry="14" fill="#D97706" />
            <ellipse cx="40" cy="20" rx="28" ry="11" fill="#F59E0B" />
            <rect x="9" y="43" width="62" height="10" rx="4" fill="#92400E" />
            <ellipse cx="40" cy="60" rx="31" ry="10" fill="#D97706" />
          </svg>
        </div>
        <div className="anim-float-3 drop-shadow-lg">
          <svg width="54" height="54" viewBox="0 0 80 80" fill="none">
            <path d="M40 8 L72 68 H8 Z" fill="#D97706" />
            <path d="M40 16 L66 63 H14 Z" fill="#DC2626" />
            <path d="M40 22 L62 60 H18 Z" fill="#FCD34D" />
            <circle cx="40" cy="36" r="5" fill="#B91C1C" />
          </svg>
        </div>
        <div className="anim-float-5 drop-shadow-lg">
          <svg width="54" height="54" viewBox="0 0 80 80" fill="none">
            <rect x="18" y="10" width="8" height="34" rx="4" fill="#FBBF24" />
            <rect x="28" y="6" width="8" height="38" rx="4" fill="#F59E0B" />
            <rect x="38" y="8" width="8" height="36" rx="4" fill="#FBBF24" />
            <rect x="48" y="12" width="8" height="32" rx="4" fill="#FCD34D" />
            <path d="M13 44 L67 44 L62 72 H18 Z" fill="#DC2626" />
          </svg>
        </div>
        <div className="anim-float-2 drop-shadow-lg">
          <svg width="54" height="54" viewBox="0 0 80 80" fill="none">
            <rect x="52" y="6" width="5" height="36" rx="2.5" fill="#EF4444" />
            <path d="M15 28 L20 72 H60 L65 28 Z" fill="#0EA5E9" />
            <rect x="13" y="22" width="54" height="8" rx="4" fill="#38BDF8" />
          </svg>
        </div>
      </div>
    </main>
  );
}
