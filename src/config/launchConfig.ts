export interface ModuleCover {
  readonly number: string;
  readonly title: string;
  readonly imagePath: string;
  readonly alt: string;
}

export interface LaunchConfig {
  /** Data e hora de início do lançamento em ISO-8601 com fuso America/Fortaleza (UTC-03:00). */
  readonly launchStartIso: string;
  /** Data e hora de encerramento do lançamento em ISO-8601 com fuso America/Fortaleza (UTC-03:00). */
  readonly launchEndIso: string;
  /**
   * Controle de compra antecipada antes de launchStartIso.
   * Mantenha false para não habilitar compra antecipada sem autorização.
   */
  readonly allowPreLaunchPurchase: boolean;
  /** Valor em centavos durante os 7 dias de lançamento (R$ 47,00 = 4700). */
  readonly launchPriceCents: number;
  /** Valor em centavos após o encerramento do lançamento (R$ 97,00 = 9700). */
  readonly regularPriceCents: number;
  /** Valor de referência comercial em centavos (R$ 197,00 = 19700). */
  readonly referencePriceCents: number;
  /**
   * Exibe "De R$ 197,00" riscado apenas quando essa referência comercial
   * for verdadeira e comprovável antes da publicação.
   */
  readonly referencePriceConfirmed: boolean;
  /** Link real do checkout da Cakto para a oferta de R$ 47,00. */
  readonly launchCheckoutUrl: string;
  /** Link real do checkout da Cakto para a oferta regular de R$ 97,00. */
  readonly regularCheckoutUrl: string;
  /** URL de embed (iframe) da VSL (YouTube, Vimeo, PandaVideo, Vturb, etc.). */
  readonly vslEmbedUrl: string;
  /** URL direta de vídeo MP4/HLS para a VSL, caso não utilize iframe. */
  readonly vslVideoUrl: string;
  /** Imagem principal do Cody na primeira dobra. */
  readonly heroImageUrl: string;
  /** Arte superior do card de oferta (substituir pela arte dedicada quando enviada). */
  readonly offerArtUrl: string;
  /**
   * Defina como true quando a arte dedicada do card de oferta já contiver
   * o título "CÓDIGO 27" e a frase "A NOVA ERA DE GANHAR DINHEIRO COM IA",
   * evitando qualquer duplicação de texto.
   */
  readonly offerArtHasEmbeddedTitle: boolean;
  /** E-mail verdadeiro de suporte para exibição no rodapé. */
  readonly supportEmail: string;
  /** URL real dos Termos de Uso (opcional; abre documento integrado se vazio). */
  readonly termsUrl: string;
  /** URL real da Política de Privacidade (opcional; abre documento integrado se vazio). */
  readonly privacyUrl: string;
  /** Ordem oficial das seis capas dos módulos (proporção 2:3). */
  readonly modules: readonly ModuleCover[];
}

export const LAUNCH_CONFIG: LaunchConfig = {
  launchStartIso: '2026-12-31T00:00:00-03:00',
  launchEndIso: '2027-01-07T00:00:00-03:00',
  allowPreLaunchPurchase: true,
  launchPriceCents: 4700,
  regularPriceCents: 9700,
  referencePriceCents: 19700,
  referencePriceConfirmed: true,
  launchCheckoutUrl: 'https://pay.cakto.com.br/35hk4c4_1432737',
  regularCheckoutUrl: 'https://pay.cakto.com.br/35hk4c4_1432737',
  vslEmbedUrl: 'https://youtu.be/8_1Z0XqKDnA',
  vslVideoUrl: '',
  heroImageUrl: '/assets/aistudio/Agente_Misterioso_na_Poltrona_Chesterfield_8072dab8.png',
  offerArtUrl: '/assets/aistudio/Agente_Misterioso_na_Poltrona_Chesterfield_8072dab8.png',
  offerArtHasEmbeddedTitle: false,
  supportEmail: '',
  termsUrl: '',
  privacyUrl: '',
  modules: [
    {
      number: '01',
      title: 'Máquina de Renda',
      imagePath: '/assets/aistudio/Imagem_do_ChatGPT_8_de_dez._de_2026__15_32_15-1_87524b61.png',
      alt: 'Capa do Módulo 01 — Máquina de Renda do programa CÓDIGO 27',
    },
    {
      number: '02',
      title: 'Arsenal 27',
      imagePath: '/assets/aistudio/Imagem_do_ChatGPT_8_de_dez._de_2026__15_32_16-2_52f3917f.png',
      alt: 'Capa do Módulo 02 — Arsenal 27 do programa CÓDIGO 27',
    },
    {
      number: '03',
      title: 'Código da Persuasão',
      imagePath: '/assets/aistudio/Imagem_do_ChatGPT_8_de_dez._de_2026__15_32_18-3_6f979e20.png',
      alt: 'Capa do Módulo 03 — Código da Persuasão do programa CÓDIGO 27',
    },
    {
      number: '04',
      title: 'Engenharia Comercial',
      imagePath: '/assets/aistudio/Imagem_do_ChatGPT_8_de_dez._de_2026__15_32_19-4_66ff1049.png',
      alt: 'Capa do Módulo 04 — Engenharia Comercial do programa CÓDIGO 27',
    },
    {
      number: '05',
      title: 'Arsenal de Ferramentas',
      imagePath: '/assets/aistudio/Imagem_do_ChatGPT_8_de_dez._de_2026__15_32_20-5_51053c85.png',
      alt: 'Capa do Módulo 05 — Arsenal de Ferramentas do programa CÓDIGO 27',
    },
    {
      number: '06',
      title: 'Protocolo 2027',
      imagePath: '/assets/aistudio/Imagem_do_ChatGPT_8_de_dez._de_2026__15_32_21-6_c36f743e.png',
      alt: 'Capa do Módulo 06 — Protocolo 2027 do programa CÓDIGO 27',
    },
  ],
};
