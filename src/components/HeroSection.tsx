import { ArrowRight, Check } from 'lucide-react';
import { AirbnbIcon, BookingIcon, PixIcon, WhatsAppIcon } from './Icons';
import { WordReveal } from './WordReveal';

interface HeroSectionProps {
  onStartSimulator: () => void;
  onNavigateSection: (id: string) => void;
}

export function HeroSection({ onStartSimulator, onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-white pt-10 pb-14 md:pt-16 md:pb-20 border-b border-zinc-200/80"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: High-impact condensed editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-4">
              Para pousadas que buscam margem e autonomia
            </p>

            <WordReveal
              as="h1"
              immediate
              staggerMs={42}
              className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[0.98]"
              style={{ fontSize: 'clamp(2.5rem, 4.7vw, 4.25rem)' }}
              segments={[
                { text: 'Sua pousada com' },
                { text: 'mais ocupação', highlight: true },
                { text: 'e reservas diretas sem comissão.' },
              ]}
            />

            <p className="mt-6 text-base md:text-lg leading-[1.6] text-zinc-600 max-w-[50ch]">
              Não entregamos apenas um site institucional. Construímos o motor de reservas próprias
              da sua pousada para vender no Pix e cartão sem pagar 18% para intermediários — com
              upsell de atendimento automático 24h no WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartSimulator}
                data-cursor="Simular"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#FACC15] px-6 py-3.5 text-sm md:text-base font-semibold text-[#111110] transition-colors duration-150 hover:bg-[#EAB308] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
              >
                <span>Calcular economia nas OTAs</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#mural"
                className="nav-underline text-sm md:text-base font-semibold text-[#111110] whitespace-nowrap shrink-0 py-2"
              >
                Ver telas de projetos
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-zinc-500">
              <span className="text-[#111110] font-semibold">Conectado ao que já funciona:</span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <AirbnbIcon className="w-4 h-4 text-[#111110]" />
                <span>Airbnb iCal</span>
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <BookingIcon className="w-4 h-4 text-[#111110]" />
                <span>Booking.com</span>
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <PixIcon className="w-4 h-4 text-[#111110]" />
                <span>Pix Direto</span>
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <WhatsAppIcon className="w-4 h-4 text-[#111110]" />
                <span>WhatsApp 24h</span>
              </span>
            </div>
          </div>

          {/* Right Column: 3 Animated Floating Glass Cards of a Pousada Website */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto w-full max-w-[560px] min-h-[470px] sm:min-h-[520px] flex flex-col justify-center">
              {/* Subtle architectural grid & warm yellow ambient light behind glass cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-2xl border border-zinc-200/70 bg-[#FAFAFA]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(17,17,16,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,16,0.035) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-10 top-14 h-52 w-52 rounded-full bg-[#FACC15]/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-8 bottom-12 h-44 w-44 rounded-full bg-zinc-300/35 blur-3xl"
              />

              {/* Glass Card 1 (Top Left): Site Vitrine da Pousada */}
              <div className="relative z-10 w-[86%] sm:w-[74%] hero-float-a">
                <button
                  type="button"
                  onClick={() => onNavigateSection('modelos')}
                  data-cursor="Explorar"
                  className="w-full text-left rounded-xl border border-white/80 bg-white/75 backdrop-blur-xl p-3.5 shadow-[0_24px_48px_-16px_rgba(17,17,16,0.14)] ring-1 ring-[#111110]/8 transition-shadow duration-200 hover:shadow-[0_28px_54px_-14px_rgba(17,17,16,0.2)] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-200/80">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">
                      pousadamarealta.com.br
                    </span>
                  </div>

                  <div className="mt-2.5 relative h-32 w-full overflow-hidden rounded-lg">
                    <img
                      src="/src/assets/images/hero_pousada_boutique_1797477224312.jpg"
                      alt="Tela do site de reserva direta para pousada litorânea"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 text-white">
                      <div>
                        <p className="font-display text-sm uppercase tracking-tight leading-none">
                          Pousada Maré Alta
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-200">
                          Check-in 14/05 · Melhor tarifa no site
                        </p>
                      </div>
                      <span className="rounded bg-[#FACC15] px-2 py-1 text-[10px] font-semibold text-[#111110] whitespace-nowrap">
                        Reservar direto
                      </span>
                    </div>
                  </div>
                </button>
                <p className="mt-2 pl-1 text-[11px] font-medium tracking-tight text-zinc-500">
                  mais reservas + visibilidade no Google
                </p>
              </div>

              {/* Glass Card 2 (Center Right): Checkout Direto sem Comissão */}
              <div className="relative z-20 ml-auto -mt-6 sm:-mt-10 w-[82%] sm:w-[68%] hero-float-b">
                <button
                  type="button"
                  onClick={() => onNavigateSection('simulador')}
                  data-cursor="Simular"
                  className="w-full text-left rounded-xl border border-white/90 bg-white/80 backdrop-blur-xl p-4 shadow-[0_26px_52px_-16px_rgba(17,17,16,0.18)] ring-1 ring-[#111110]/10 transition-shadow duration-200 hover:shadow-[0_30px_60px_-14px_rgba(17,17,16,0.24)] cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-zinc-500">
                        Checkout próprio · Pix imediato
                      </p>
                      <p className="mt-0.5 font-display text-lg font-semibold uppercase tracking-tight text-[#111110]">
                        Suíte Vista Mar · 3 diárias
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded bg-[#FACC15] px-2 py-0.5 text-[10px] font-semibold text-[#111110] shrink-0">
                      <Check className="w-3 h-3" />
                      <span>0% taxa</span>
                    </span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-zinc-200/80 grid grid-cols-3 gap-2 text-[11px]">
                    <div>
                      <span className="block text-zinc-500">Total pago</span>
                      <span className="font-mono tabular-nums font-semibold text-[#111110]">
                        R$ 2.340
                      </span>
                    </div>
                    <div>
                      <span className="block text-zinc-500">Comissão OTA</span>
                      <span className="font-mono tabular-nums text-zinc-400 line-through">
                        R$ 421
                      </span>
                    </div>
                    <div>
                      <span className="block text-zinc-500">No caixa</span>
                      <span className="font-mono tabular-nums font-semibold text-[#111110]">
                        +R$ 421
                      </span>
                    </div>
                  </div>
                </button>
                <p className="mt-2 pr-1 text-right text-[11px] font-medium tracking-tight text-zinc-500">
                  + lucro líquido por diária · autonomia total
                </p>
              </div>

              {/* Glass Card 3 (Bottom Left): Atendimento Automático 24h */}
              <div className="relative z-30 -mt-3 sm:-mt-5 w-[80%] sm:w-[66%] hero-float-c">
                <button
                  type="button"
                  onClick={() => onNavigateSection('solucoes')}
                  data-cursor="Ver"
                  className="w-full text-left rounded-xl border border-white/85 bg-[#111110]/88 backdrop-blur-xl p-4 text-white shadow-[0_24px_48px_-14px_rgba(17,17,16,0.28)] ring-1 ring-white/15 transition-shadow duration-200 hover:shadow-[0_28px_56px_-12px_rgba(17,17,16,0.36)] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#FACC15]">
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Atendimento 24h</span>
                    </span>
                    <span className="font-mono tabular-nums">23:42 · 18s</span>
                  </div>

                  <p className="mt-2 text-xs text-zinc-200 leading-snug">
                    “Tem chalé disponível para o feriado de sexta a domingo?”
                  </p>
                  <div className="mt-2.5 rounded-md bg-white/10 px-2.5 py-2 text-[11px] text-zinc-100">
                    <span className="font-semibold text-[#FACC15]">Reserva pronta:</span> 2 diárias
                    confirmadas com fotos e link Pix enviado.
                  </div>
                </button>
                <p className="mt-2 pl-1 text-[11px] font-medium tracking-tight text-zinc-500">
                  atendimento automático · zero reservas perdidas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clean typographic metrics strip */}
        <div className="mt-14 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display tabular-nums text-3xl md:text-4xl font-semibold text-[#111110]">
              15%–22%
            </p>
            <p className="mt-1 text-sm text-zinc-600 leading-snug">
              Margem recuperada por diária vendida fora de plataformas
            </p>
          </div>
          <div>
            <p className="font-display tabular-nums text-3xl md:text-4xl font-semibold text-[#111110]">
              R$ 0,00
            </p>
            <p className="mt-1 text-sm text-zinc-600 leading-snug">
              Comissão cobrada pela Neovian sobre suas reservas diretas
            </p>
          </div>
          <div>
            <p className="font-display tabular-nums text-3xl md:text-4xl font-semibold text-[#111110]">
              &lt; 45 seg
            </p>
            <p className="mt-1 text-sm text-zinc-600 leading-snug">
              Tempo de resposta no WhatsApp com o upsell de automação 24h
            </p>
          </div>
          <div>
            <p className="font-display tabular-nums text-3xl md:text-4xl font-semibold text-[#111110]">
              100%
            </p>
            <p className="mt-1 text-sm text-zinc-600 leading-snug">
              Autonomia sobre lista de hóspedes e recompra de temporada
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
