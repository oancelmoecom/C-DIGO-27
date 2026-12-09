import {Check, X} from 'lucide-react';

const BEFORE_ITEMS = [
  'Usar IA apenas para tirar dúvidas.',
  'Não saber o que vender.',
  'Desperdiçar horas procurando métodos.',
  'Não saber como conseguir clientes.',
  'Ter acesso à tecnologia sem saber monetizá-la.',
] as const;

const AFTER_ITEMS = [
  'Aprender a criar serviços utilizando IA.',
  'Saber quais serviços oferecer.',
  'Ter estratégias organizadas para aplicar.',
  'Aprender a prospectar e negociar.',
  'Utilizar a tecnologia como ferramenta comercial.',
] as const;

export function SectionComparison() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2
          id="comparison-heading"
          className="mx-auto max-w-2xl text-center font-display text-xl leading-[1.22] sm:text-2xl lg:text-[1.85rem] font-extrabold tracking-[-0.015em] text-white text-balance"
        >
          A MESMA TECNOLOGIA.{' '}
          <span className="text-electric-gradient">DUAS FORMAS DE UTILIZÁ-LA.</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-red-500/25 bg-[#0B0D14] p-5 sm:p-6">
            <h3 className="text-center font-display text-base sm:text-lg font-bold tracking-[0.08em] uppercase text-red-400">
              ANTES
            </h3>
            <ul className="mt-4 space-y-3">
              {BEFORE_ITEMS.map((item) => (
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
              COM O CÓDIGO 27
            </h3>
            <ul className="mt-4 space-y-3">
              {AFTER_ITEMS.map((item) => (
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

        <p className="mt-7 mx-auto max-w-lg text-center text-[0.84rem] sm:text-[0.95rem] font-medium text-[#C4CDD9]">
          A inteligência artificial já está ao seu alcance. Aprender a monetizá-la é o próximo passo.
        </p>
      </div>
    </section>
  );
}
