import {Check, X} from 'lucide-react';

const NOT_FOR_YOU_ITEMS = [
  'Se procura dinheiro fácil.',
  'Se espera que a IA faça tudo sozinha.',
  'Se pretende comprar e deixar o conteúdo parado.',
  'Se não está disposto a executar.',
] as const;

const FOR_YOU_ITEMS = [
  'Se quer construir uma nova fonte de renda.',
  'Se quer começar mesmo sem experiência.',
  'Se quer aprender a vender serviços digitais.',
  'Se quer explorar o potencial comercial da IA.',
] as const;

export function SectionQualification() {
  return (
    <section
      aria-labelledby="qualification-heading"
      className="border-t border-white/8 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2
          id="qualification-heading"
          className="mx-auto max-w-2xl text-center font-display text-xl leading-[1.22] sm:text-2xl lg:text-[1.85rem] font-extrabold tracking-[-0.015em] text-white text-balance"
        >
          NÃO ADQUIRA O CÓDIGO 27 PARA SER APENAS MAIS UM CONSUMIDOR DE CONTEÚDO.
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-red-500/25 bg-[#0B0D14] p-5 sm:p-6">
            <h3 className="text-center font-display text-base sm:text-lg font-bold tracking-[0.08em] uppercase text-red-400">
              NÃO É PARA VOCÊ
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NOT_FOR_YOU_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.84rem] sm:text-[0.92rem] leading-snug sm:leading-relaxed text-[#C4CDD9]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/12 text-red-400">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#168BFF]/40 bg-[#080E1A] p-5 sm:p-6 shadow-[0_0_32px_rgba(22,139,255,0.08)]">
            <h3 className="text-center font-display text-base sm:text-lg font-bold tracking-[0.08em] uppercase text-[#60B2FF]">
              É PARA VOCÊ
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOR_YOU_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.84rem] sm:text-[0.92rem] leading-snug sm:leading-relaxed text-white"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#168BFF]/15 text-[#168BFF]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
