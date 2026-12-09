import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Como funciona o acesso ao CÓDIGO 27?',
    answer:
      'Assim que o pagamento é aprovado pela Cakto, seu acesso é liberado imediatamente para entrar na área de membros com todos os módulos e materiais.',
  },
  {
    question: 'Preciso ter experiência com inteligência artificial ou vendas?',
    answer:
      'Não. O programa foi estruturado para quem está começando do zero, com métodos, scripts e modelos organizados para você aplicar passo a passo.',
  },
  {
    question: 'O pagamento é único ou possui mensalidades?',
    answer:
      'O pagamento é único. Você não paga mensalidades nem taxas extras para acessar o conteúdo do programa.',
  },
  {
    question: 'Em quanto tempo consigo começar a aplicar?',
    answer:
      'No mesmo dia da compra. Você já inicia com o protocolo de execução de 30 dias e avança no seu ritmo conforme executa cada etapa.',
  },
  {
    question: 'Como funciona a garantia de 7 dias?',
    answer:
      'Você tem 7 dias corridos a partir da compra para explorar o conteúdo. Se achar que não atendeu às suas expectativas, basta solicitar o reembolso dentro desse prazo.',
  },
] as const;

export function SectionFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-white/8 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="text-center font-display text-xl sm:text-2xl font-extrabold tracking-[0.02em] uppercase text-white"
        >
          PERGUNTAS FREQUENTES
        </h2>

        <div className="mt-7 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-trigger-${idx}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-white/12 bg-[#080D18] transition-colors hover:border-[#168BFF]/40"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm sm:text-[0.95rem] font-bold text-white cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#168BFF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-white/8 px-5 py-3.5 text-[0.83rem] sm:text-sm leading-relaxed text-[#C4CDD9]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
