import type {LaunchConfig} from '../config/launchConfig';

export type OfferPhase = 'pre_launch' | 'launch' | 'regular';

export interface OfferState {
  readonly phase: OfferPhase;
  readonly activePriceCents: number;
  readonly activePriceFormatted: string;
  readonly regularPriceFormatted: string;
  readonly referencePriceFormatted: string;
  readonly showReferencePrice: boolean;
  readonly showPostLaunchNotice: boolean;
  readonly conditionLabel: string;
  readonly priceLeadLabel: string;
  readonly canPurchase: boolean;
  readonly rawCheckoutUrl: string;
  readonly launchStartDisplay: string;
  readonly launchEndDisplay: string;
}

export const ALLOWED_TRACKING_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'src',
  'sck',
] as const;

export function formatBrl(cents: number): string {
  const reais = (cents / 100).toFixed(2).replace('.', ',');
  return `R$ ${reais}`;
}

export function formatBrasiliaDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }

  const formatter = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Fortaleza',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';

  const day = get('day');
  const month = get('month');
  const year = get('year');
  const hour = get('hour');
  const minute = get('minute');

  if (minute === '00') {
    return `${day}/${month}/${year} às ${hour}h`;
  }
  return `${day}/${month}/${year} às ${hour}h${minute}`;
}

export function getOfferPhase(config: LaunchConfig, now: Date = new Date()): OfferPhase {
  const nowMs = now.getTime();
  const startMs = Date.parse(config.launchStartIso);
  const endMs = Date.parse(config.launchEndIso);

  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    return 'launch';
  }

  if (nowMs < startMs) {
    return 'pre_launch';
  }

  if (nowMs < endMs) {
    return 'launch';
  }

  return 'regular';
}

export function getOfferState(config: LaunchConfig, now: Date = new Date()): OfferState {
  const phase = getOfferPhase(config, now);
  const isRegular = phase === 'regular';
  const activePriceCents = isRegular ? config.regularPriceCents : config.launchPriceCents;
  const rawCheckoutUrl = isRegular ? config.regularCheckoutUrl : config.launchCheckoutUrl;
  const hasCheckoutUrl = rawCheckoutUrl.trim().length > 0;
  const phaseAllowsPurchase = phase !== 'pre_launch' || config.allowPreLaunchPurchase;

  return {
    phase,
    activePriceCents,
    activePriceFormatted: formatBrl(activePriceCents),
    regularPriceFormatted: formatBrl(config.regularPriceCents),
    referencePriceFormatted: formatBrl(config.referencePriceCents),
    showReferencePrice: config.referencePriceConfirmed && activePriceCents < config.referencePriceCents,
    showPostLaunchNotice: !isRegular,
    conditionLabel: isRegular ? 'CONDIÇÃO OFICIAL DO PROGRAMA' : 'CONDIÇÃO EXCLUSIVA DE LANÇAMENTO',
    priceLeadLabel: isRegular ? 'INVESTIMENTO' : 'POR APENAS',
    canPurchase: phaseAllowsPurchase && hasCheckoutUrl,
    rawCheckoutUrl: rawCheckoutUrl.trim(),
    launchStartDisplay: formatBrasiliaDateTime(config.launchStartIso),
    launchEndDisplay: formatBrasiliaDateTime(config.launchEndIso),
  };
}

export function buildCheckoutHref(baseUrl: string, currentSearch: string): string | null {
  const trimmed = baseUrl.trim();
  if (!trimmed) {
    return null;
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(trimmed);
  } catch {
    return null;
  }

  if (targetUrl.protocol !== 'https:' && targetUrl.protocol !== 'http:') {
    return null;
  }

  const incoming = new URLSearchParams(currentSearch);
  for (const key of ALLOWED_TRACKING_PARAMS) {
    const val = incoming.get(key);
    if (val && !targetUrl.searchParams.has(key)) {
      targetUrl.searchParams.set(key, val);
    }
  }

  return targetUrl.toString();
}
