import {useState} from 'react';
import type {LaunchConfig} from '../config/launchConfig';
import type {OfferState} from '../lib/launchPricing';
import {CheckoutAction} from './CheckoutAction';
import {VslYouTubePlayer} from './VslYouTubePlayer';

interface SectionHeroVslProps {
  config: LaunchConfig;
  offerState: OfferState;
}

export function SectionHeroVsl({config, offerState}: SectionHeroVslProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section aria-labelledby="hero-headline" className="relative overflow-hidden bg-[#05070D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] -translate-x-1/2 rounded-full bg-[#168BFF]/14 blur-[120px]"
      />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center px-4 pt-3.5 sm:pt-5">
        <a
          href="#top"
          id="top"
          className="pointer-events-auto inline-flex items-center font-display text-base sm:text-lg font-extrabold tracking-[0.2em] uppercase text-white whitespace-nowrap shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
        >
          CÓDIGO <span className="ml-1.5 text-[#168BFF]">27</span>
        </a>
      </header>

      <div className="relative z-10 mx-auto max-w-5xl pb-12 lg:pb-16">
        <div className="flex flex-col items-center text-center">
          <div className="relative mx-auto w-full sm:max-w-[580px] lg:max-w-[680px] aspect-square">
            {!heroImgFailed ? (
              <img
                src={config.heroImageUrl}
                alt="Cody sentado em poltrona preta de terno azul, balaclava branca, óculos prateados, boné preto e mãos robóticas cromadas"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="hero-image-fade h-full w-full object-cover object-top select-none"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center border border-[#168BFF]/25 bg-[#080C16]">
                <span className="font-display text-2xl font-extrabold tracking-[0.16em] text-white/80">
                  CÓDIGO 27
                </span>
              </div>
            )}
          </div>

          <div className="relative z-20 -mt-20 sm:-mt-32 lg:-mt-36 flex flex-col items-center px-4 sm:px-6 text-center">
            <h1
              id="hero-headline"
              className="relative max-w-[340px] sm:max-w-2xl font-display text-[1.68rem] leading-[1.12] sm:text-[2.2rem] lg:text-[2.65rem] font-extrabold tracking-[-0.01em] text-white drop-shadow-[0_4px_24px_rgba(5,7,13,0.98)] text-balance"
            >
              VOCÊ JÁ IMAGINOU QUANTO TEMPO ESTÁ PERDENDO POR USAR A IA{' '}
              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 -inset-y-2 rounded-full bg-[#168BFF]/28 blur-2xl"
                />
                <span className="relative text-electric-gradient">APENAS PARA ESTUDAR?</span>
              </span>
            </h1>

            <p className="relative mt-4 max-w-lg text-[0.875rem] sm:text-[0.975rem] leading-[1.6] text-[#C4CDD9]">
              Poucas pessoas sabem como lucrar com a inteligência artificial. Descubra como
              transformar a IA em uma ferramenta de renda, e não apenas de estudo, com o CÓDIGO 27.
            </p>

            <div className="relative mt-6 flex w-full sm:w-auto flex-col items-center">
              <CheckoutAction
                label="QUERO GANHAR DINHEIRO COM IA"
                offerState={offerState}
                anchorHref="#oferta"
              />
              <p className="mt-2.5 text-center text-[0.72rem] sm:text-xs text-[#94A3B8] leading-relaxed">
                Acesso imediato após a confirmação • Pagamento único • Garantia de 7 dias
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-12 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <VslYouTubePlayer videoUrl={config.vslEmbedUrl} />
        </div>
      </div>
    </section>
  );
}
