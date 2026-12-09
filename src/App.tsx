import {useMemo} from 'react';
import {LAUNCH_CONFIG} from './config/launchConfig';
import {getOfferState} from './lib/launchPricing';
import {SectionHeroVsl} from './components/SectionHeroVsl';
import {TechRibbon} from './components/TechRibbon';
import {SectionComparison} from './components/SectionComparison';
import {SectionQualification} from './components/SectionQualification';
import {SectionOfferAndModules} from './components/SectionOfferAndModules';
import {SectionFaq} from './components/SectionFaq';
import {SectionGuaranteeFooter} from './components/SectionGuaranteeFooter';

const TOP_RIBBON_ITEMS = [
  'CÓDIGO 27',
  'A NOVA ERA DE GANHAR DINHEIRO COM IA',
  'EXECUÇÃO DIGITAL',
  'IA COMO FERRAMENTA DE RENDA',
] as const;

const OFFER_RIBBON_ITEMS = [
  'CONDIÇÃO EXCLUSIVA DE LANÇAMENTO',
  'CÓDIGO 27',
  'PROTOCOLO DE 30 DIAS',
  'ACESSO IMEDIATO',
] as const;

export default function App() {
  const offerState = useMemo(() => getOfferState(LAUNCH_CONFIG, new Date()), []);

  return (
    <main className="min-h-screen bg-[#05070D] text-white">
      <SectionHeroVsl config={LAUNCH_CONFIG} offerState={offerState} />
      <TechRibbon items={TOP_RIBBON_ITEMS} />
      <SectionComparison />
      <SectionQualification />
      <TechRibbon items={OFFER_RIBBON_ITEMS} reverse />
      <SectionOfferAndModules config={LAUNCH_CONFIG} offerState={offerState} />
      <SectionFaq />
      <SectionGuaranteeFooter config={LAUNCH_CONFIG} />
    </main>
  );
}
