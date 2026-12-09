interface TechRibbonProps {
  items: readonly string[];
  reverse?: boolean;
}

export function TechRibbon({items, reverse = false}: TechRibbonProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-24 sm:h-28 w-full items-center justify-center overflow-hidden bg-[#05070D] select-none"
    >
      {/* Faixa traseira azul elétrica com texto branco inclinada em uma diagonal */}
      <div
        className={`absolute left-1/2 top-1/2 z-10 w-[116%] -translate-x-1/2 -translate-y-1/2 bg-[#168BFF] py-2 sm:py-2.5 shadow-[0_0_30px_rgba(22,139,255,0.4)] ${
          reverse ? 'rotate-[2.4deg] sm:rotate-[2.8deg]' : '-rotate-[2.4deg] sm:-rotate-[2.8deg]'
        }`}
      >
        <div
          className={`flex w-max items-center gap-6 sm:gap-10 whitespace-nowrap ${
            reverse ? 'animate-ribbon' : 'animate-ribbon-reverse'
          }`}
        >
          {repeated.map((label, index) => (
            <span
              key={`blue-${label}-${index}`}
              className="inline-flex items-center gap-6 sm:gap-10 font-display text-[0.7rem] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-white"
            >
              <span>{label}</span>
              <span className="text-white/75">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Faixa frontal branca com texto azul elétrico inclinada na diagonal invertida */}
      <div
        className={`absolute left-1/2 top-1/2 z-20 w-[116%] -translate-x-1/2 -translate-y-1/2 bg-white py-2 sm:py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)] ${
          reverse ? '-rotate-[2.4deg] sm:-rotate-[2.8deg]' : 'rotate-[2.4deg] sm:rotate-[2.8deg]'
        }`}
      >
        <div
          className={`flex w-max items-center gap-6 sm:gap-10 whitespace-nowrap ${
            reverse ? 'animate-ribbon-reverse' : 'animate-ribbon'
          }`}
        >
          {repeated.map((label, index) => (
            <span
              key={`white-${label}-${index}`}
              className="inline-flex items-center gap-6 sm:gap-10 font-display text-[0.7rem] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-[#168BFF]"
            >
              <span>{label}</span>
              <span className="text-[#168BFF]/55">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
