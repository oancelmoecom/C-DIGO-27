import {useEffect, useRef, useState} from 'react';
import {ShieldCheck, X} from 'lucide-react';
import type {LaunchConfig} from '../config/launchConfig';

type LegalDocType = 'terms' | 'privacy' | 'support' | null;

interface SectionGuaranteeFooterProps {
  config: LaunchConfig;
}

export function SectionGuaranteeFooter({config}: SectionGuaranteeFooterProps) {
  const [activeDoc, setActiveDoc] = useState<LegalDocType>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeDoc) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeDoc]);

  const hasSupportEmail = config.supportEmail.trim().length > 0;
  const hasTermsUrl = config.termsUrl.trim().length > 0;
  const hasPrivacyUrl = config.privacyUrl.trim().length > 0;

  return (
    <section
      aria-labelledby="guarantee-heading"
      className="border-t border-white/8 pt-12 pb-8 sm:pt-16 sm:pb-10"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-[#168BFF]/35 bg-[#168BFF]/10 text-[#168BFF] shadow-[0_0_28px_rgba(22,139,255,0.18)]">
          <ShieldCheck className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </div>

        <h2
          id="guarantee-heading"
          className="mt-4 font-display text-xl sm:text-2xl font-extrabold tracking-[-0.01em] text-white"
        >
          7 DIAS DE GARANTIA INCONDICIONAL
        </h2>

        <p className="mt-3 text-[0.84rem] sm:text-[0.95rem] leading-relaxed text-[#C4CDD9]">
          Acesse o Código 27, explore os materiais e conheça as estratégias. Se o conteúdo não
          atender às suas expectativas, solicite seu reembolso dentro de 7 dias.
        </p>

        <p className="mt-2.5 text-[0.84rem] sm:text-[0.95rem] font-semibold text-white">
          Seu dinheiro está protegido. Sua execução depende de você.
        </p>
      </div>

      <footer className="mt-10 border-t border-white/8 pt-7">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-3 px-4 sm:px-6 text-center text-xs text-[#94A3B8]">
          <p>© 2026–2027 CÓDIGO 27. Todos os direitos reservados.</p>

          <nav aria-label="Links legais e suporte" className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {hasSupportEmail ? (
              <a
                href={`mailto:${config.supportEmail}`}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Suporte: {config.supportEmail}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setActiveDoc('support')}
                className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Suporte
              </button>
            )}

            <span aria-hidden="true" className="text-white/25">
              ·
            </span>

            {hasTermsUrl ? (
              <a
                href={config.termsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Termos de Uso
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setActiveDoc('terms')}
                className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Termos de Uso
              </button>
            )}

            <span aria-hidden="true" className="text-white/25">
              ·
            </span>

            {hasPrivacyUrl ? (
              <a
                href={config.privacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Política de Privacidade
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setActiveDoc('privacy')}
                className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Política de Privacidade
              </button>
            )}
          </nav>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        onCancel={() => setActiveDoc(null)}
        aria-labelledby="legal-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-white/15 bg-[#0A0E17] p-6 text-left text-white backdrop:bg-black/80"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="legal-dialog-title" className="font-display text-lg font-bold text-white">
            {activeDoc === 'terms' && 'Termos de Uso — CÓDIGO 27'}
            {activeDoc === 'privacy' && 'Política de Privacidade — CÓDIGO 27'}
            {activeDoc === 'support' && 'Atendimento e Suporte — CÓDIGO 27'}
          </h3>
          <button
            type="button"
            onClick={() => setActiveDoc(null)}
            aria-label="Fechar janela"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#C4CDD9]">
          {activeDoc === 'terms' && (
            <>
              <p>
                O CÓDIGO 27 é um programa digital composto por seis módulos de conteúdo escrito,
                com entrega e processamento de pagamento realizados pela plataforma Cakto.
              </p>
              <p>
                O acesso é individual, liberado após a confirmação do pagamento, com garantia
                incondicional de 7 dias contados a partir da data da compra.
              </p>
            </>
          )}
          {activeDoc === 'privacy' && (
            <>
              <p>
                Esta página não coleta senhas, dados de cartão de crédito ou informações bancárias
                diretamente. Todo o processamento financeiro ocorre no ambiente seguro da Cakto.
              </p>
              <p>
                Parâmetros de origem de campanha (UTM) são preservados exclusivamente para
                atribuição de tráfego no momento do redirecionamento ao checkout.
              </p>
            </>
          )}
          {activeDoc === 'support' && (
            <p>
              O e-mail oficial de atendimento ao aluno deve ser informado na configuração de
              lançamento antes da publicação da página.
            </p>
          )}
        </div>
      </dialog>
    </section>
  );
}
