import { ArrowRight, Check } from 'lucide-react';
import { WordReveal } from './WordReveal';

export type SolutionPlan = 'site-direto' | 'site-automacao';

interface OfferComparisonProps {
  selectedPlan: SolutionPlan;
  onSelectPlan: (plan: SolutionPlan) => void;
}

export function OfferComparison({ selectedPlan, onSelectPlan }: OfferComparisonProps) {
  return (
    <section id="solucoes" className="bg-[#FAFAFA] py-16 md:py-24 border-b border-zinc-200/80">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
            Escopo &amp; Escalabilidade
          </p>
          <WordReveal
            as="h2"
            className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[1.02]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
            segments={[
              { text: 'Comece pelo' },
              { text: 'canal direto', highlight: true },
              { text: 'ou ative o atendimento automático 24h.' },
            ]}
          />
          <p className="mt-4 text-base text-zinc-600 leading-relaxed">
            Estruturamos o projeto de acordo com o momento da sua pousada e o tamanho da sua operação
            — sempre focado em retorno sobre as comissões que hoje ficam nas plataformas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Tier 1: Site Direto */}
          <div
            className={`lg:col-span-5 rounded-xl bg-white border p-6 md:p-8 flex flex-col justify-between transition-colors duration-150 ${
              selectedPlan === 'site-direto' ? 'border-[#111110]' : 'border-zinc-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200">
                <span className="text-xs font-medium text-zinc-500">Fundação Obrigatória</span>
                <span className="font-mono text-xs font-medium text-[#111110]">01. Canal Próprio</span>
              </div>

              <h3 className="mt-5 font-display uppercase tracking-tight text-2xl md:text-3xl font-semibold text-[#111110]">
                Site de Reserva Direta
              </h3>
              <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                Para pousadas que já têm demanda no Google, Instagram ou indicações, mas perdem o
                hóspede para a Booking na hora de pesquisar o preço e fechar a diária.
              </p>

              <ul className="mt-6 space-y-3.5 text-sm text-[#111110]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#111110]" />
                  <span>Arquitetura editorial exclusiva focada em conversão mobile</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#111110]" />
                  <span>Motor de reservas diretas com Pix imediato e cartão sem intermediário</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#111110]" />
                  <span>Sincronização de calendário iCal/PMS com Airbnb e Booking (zero overbooking)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#111110]" />
                  <span>SEO local otimizado para posicionar seu site acima das OTAs no Google</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#111110]" />
                  <span>Base própria de hóspedes para campanhas de retorno em baixa temporada</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200">
              <p className="text-xs text-zinc-500 mb-4">
                Projeto sob diagnóstico conforme número de suítes e integrações.
              </p>
              <button
                type="button"
                onClick={() => onSelectPlan('site-direto')}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  selectedPlan === 'site-direto'
                    ? 'bg-[#111110] text-white'
                    : 'bg-zinc-100 text-[#111110] hover:bg-[#FACC15]'
                }`}
              >
                <span>
                  {selectedPlan === 'site-direto'
                    ? 'Selecionado no diagnóstico'
                    : 'Quero apenas o Site Direto'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tier 2: Upsell - Site + Automação 24h */}
          <div
            className={`lg:col-span-7 rounded-xl bg-[#111110] text-white border p-6 md:p-8 flex flex-col justify-between transition-colors duration-150 ${
              selectedPlan === 'site-automacao' ? 'border-[#FACC15]' : 'border-[#111110]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <span className="text-xs font-semibold text-[#FACC15]">
                  Upsell Recomendado · Ocupação Máxima
                </span>
                <span className="font-mono text-xs text-zinc-400">02. Site + Automação 24h</span>
              </div>

              <h3 className="mt-5 font-display uppercase tracking-tight text-2xl md:text-3xl font-semibold text-white">
                Site Direto + Atendimento &amp; Reserva Automática
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl">
                Para pousadas que não querem perder reservas à noite, aos domingos ou no pico da
                temporada quando a recepção demora para responder no WhatsApp.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                  <p className="text-xs font-semibold text-[#FACC15] mb-2">
                    Tudo do Site de Reserva Direta
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Checkout próprio sem comissão, sincronização com plataformas e captação orgânica
                    no Google Meu Negócio.
                  </p>
                </div>

                <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                  <p className="text-xs font-semibold text-[#FACC15] mb-2">
                    Agente de Reservas 24h no WhatsApp
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Responde em menos de 45 segundos com fotos das suítes, tarifas dinâmicas e link
                    pronto de pagamento.
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#FACC15]" />
                  <span>
                    Consulta automática de disponibilidade por data, número de hóspedes e feriados
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#FACC15]" />
                  <span>
                    Follow-up inteligente para orçamentos em aberto que não finalizaram o Pix
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#FACC15]" />
                  <span>
                    Transbordo humano imediato quando o hóspede solicita eventos ou grupos especiais
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">
                Avaliamos o volume de mensagens da sua pousada para dimensionar a automação.
              </p>
              <button
                type="button"
                onClick={() => onSelectPlan('site-automacao')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FACC15] px-6 py-3.5 text-sm font-semibold text-[#111110] transition-colors duration-150 hover:bg-[#EAB308] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {selectedPlan === 'site-automacao'
                    ? 'Selecionado no diagnóstico'
                    : 'Quero Site + Automação 24h'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
