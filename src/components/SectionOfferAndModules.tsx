import {useState} from 'react';
import {Check, MonitorCheck} from 'lucide-react';
import type {LaunchConfig} from '../config/launchConfig';
import type {OfferState} from '../lib/launchPricing';
import {CheckoutAction} from './CheckoutAction';
import {ModulesLoop} from './ModulesLoop';

const DELIVERABLES = [
  'Métodos para gerar renda utilizando IA.',
  'Prompts estratégicos.',
  'Scripts de abordagem e vendas.',
  'Modelos de ofertas comerciais.',
  'Ferramentas de inteligência artificial.',
  'Protocolo de execução de 30 dias.',
  'Módulos de conteúdo escrito.',
  'Acesso imediato após a aprovação do pagamento.',
] as const;

interface SectionOfferAndModulesProps {
  config: LaunchConfig;
  offerState: OfferState;
}

export function SectionOfferAndModules({config, offerState}: SectionOfferAndModulesProps) {
  const [offerArtFailed, setOfferArtFailed] = useState(false);

  return (
    <section
      id="oferta"
      aria-labelledby="offer-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2
          id="offer-heading"
          className="mx-auto max-w-2xl text-center font-display text-xl leading-[1.22] sm:text-2xl lg:text-[1.85rem] font-extrabold tracking-[-0.015em] text-white text-balance"
        >
          QUANTO VALE APRENDER A TRANSFORMAR UMA FERRAMENTA QUE VOCÊ JÁ UTILIZA EM UMA{' '}
          <span className="text-electric-gradient">POSSIBILIDADE DE RENDA?</span>
        </h2>

        <div className="mt-8 mx-auto max-w-[440px] sm:max-w-[480px] overflow-hidden rounded-2xl border border-[#168BFF]/55 bg-black shadow-[0_0_55px_rgba(22,139,255,0.18)]">
          {/* Card visual superior do produto: Cody no topo + degradê escuro subindo por toda a composição */}
          <div className="relative w-full bg-black">
            {!offerArtFailed ? (
              <div className="relative h-[240px] sm:h-[280px] w-full overflow-hidden bg-black">
                <img
                  src={config.offerArtUrl}
                  alt="Cody — CÓDIGO 27: A Nova Era de Ganhar Dinheiro com IA"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setOfferArtFailed(true)}
                  className="block h-full w-full object-cover object-top select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/70 via-35% to-black/25"
                />
              </div>
            ) : (
              <div className="flex h-48 w-full items-center justify-center bg-black" />
            )}

            {!config.offerArtHasEmbeddedTitle && (
              <div className="relative z-10 -mt-12 bg-gradient-to-t from-black via-black/95 to-transparent px-6 pt-4 pb-2 text-center">
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.1em] uppercase text-white">
                  CÓDIGO <span className="text-electric-gradient">27</span>
                </p>
                <p className="mt-1 text-[0.68rem] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#C4CDD9]">
                  A NOVA ERA DE GANHAR DINHEIRO COM IA
                </p>
              </div>
            )}
          </div>

          {/* Entregáveis, preço e botão fora da arte */}
          <div className="bg-black px-5 pt-4 pb-7 sm:px-7 sm:pb-8">
            <ul className="space-y-2.5">
              {DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.82rem] sm:text-[0.89rem] leading-snug sm:leading-relaxed text-[#E2E8F0]"
                >
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#168BFF]/18 text-[#168BFF]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="my-5 border-t border-white/10" />

            <div className="text-center">
              <p className="text-[0.68rem] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#60B2FF]">
                {offerState.conditionLabel}
              </p>

              {offerState.showReferencePrice && (
                <p className="mt-2 text-xs sm:text-sm text-[#94A3B8]">
                  De{' '}
                  <span className="line-through tabular-nums">
                    {offerState.referencePriceFormatted}
                  </span>
                </p>
              )}

              <p className="mt-1.5 text-[0.68rem] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#C4CDD9]">
                {offerState.priceLeadLabel}
              </p>

              <p
                data-testid="offer-active-price"
                className="mt-0.5 font-display text-[2.75rem] sm:text-[3.25rem] font-extrabold leading-none tracking-tight tabular-nums text-electric-gradient"
              >
                {offerState.activePriceFormatted}
              </p>

              <p className="mt-2.5 text-xs sm:text-sm font-semibold text-white">
                Pagamento único. Sem mensalidades.
              </p>

              {offerState.showPostLaunchNotice && (
                <p className="mt-1 text-[0.75rem] sm:text-xs text-[#94A3B8]">
                  Após 7 dias, o valor volta para {offerState.regularPriceFormatted}.
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-col items-center">
              <CheckoutAction
                label="DESBLOQUEAR MEU ACESSO AGORA"
                offerState={offerState}
                fullWidth
              />
              <p className="mt-2.5 text-center text-[0.7rem] sm:text-xs text-[#94A3B8]">
                Compra segura • Acesso imediato após confirmação • Garantia de 7 dias
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-14">
          <h3 className="text-center font-display text-lg sm:text-xl font-extrabold tracking-[0.06em] uppercase text-white">
            OS 6 MÓDULOS DO CÓDIGO 27
          </h3>

          <ModulesLoop modules={config.modules} />

          <div className="mt-5 mx-auto flex max-w-sm items-center justify-center gap-3 rounded-xl border border-[#168BFF]/35 bg-[#080E1A] px-5 py-3.5 text-center shadow-[0_0_24px_rgba(22,139,255,0.12)]">
            <MonitorCheck className="h-5 w-5 shrink-0 text-[#168BFF]" aria-hidden="true" />
            <p className="font-display text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-white">
              Área de membros incluída na compra
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
