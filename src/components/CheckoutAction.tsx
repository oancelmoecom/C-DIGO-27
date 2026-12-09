import {useState} from 'react';
import {buildCheckoutHref, type OfferState} from '../lib/launchPricing';

interface CheckoutActionProps {
  label: string;
  offerState: OfferState;
  fullWidth?: boolean;
  className?: string;
  /** Quando definido, direciona diretamente para uma âncora interna (ex: #oferta) */
  anchorHref?: string;
}

export function CheckoutAction({
  label,
  offerState,
  fullWidth = false,
  className = '',
  anchorHref,
}: CheckoutActionProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const currentSearch = typeof window !== 'undefined' ? window.location.search : '';
  const resolvedHref =
    !anchorHref && offerState.canPurchase
      ? buildCheckoutHref(offerState.rawCheckoutUrl, currentSearch)
      : null;

  const baseButtonClasses = [
    'cta-electric inline-flex items-center justify-center rounded-xl',
    'min-h-[50px] sm:min-h-[54px] px-7 sm:px-9 py-3.5 text-center font-display text-[0.85rem] sm:text-base font-bold',
    'tracking-[0.05em] uppercase text-white cursor-pointer',
    fullWidth ? 'w-full' : 'w-full sm:w-auto',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleUnconfiguredClick = () => {
    setNotice('Adicione o link oficial do checkout da Cakto na configuração para finalizar a compra.');
  };

  return (
    <div className={`flex flex-col items-center text-center ${fullWidth ? 'w-full' : 'w-full sm:w-auto'}`}>
      {anchorHref ? (
        <a href={anchorHref} className={baseButtonClasses}>
          {label}
        </a>
      ) : resolvedHref ? (
        <a
          href={resolvedHref}
          target="_blank"
          rel="noopener noreferrer"
          className={baseButtonClasses}
        >
          {label}
        </a>
      ) : (
        <button
          type="button"
          onClick={handleUnconfiguredClick}
          className={baseButtonClasses}
        >
          {label}
        </button>
      )}

      {notice && (
        <p
          role="status"
          className="mt-2.5 text-center text-xs sm:text-sm text-[#7CC4FF] leading-relaxed"
        >
          {notice}
        </p>
      )}
    </div>
  );
}
