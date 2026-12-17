import { AirbnbIcon, BookingIcon, GoogleIcon, PixIcon, SslTrustIcon, WhatsAppIcon } from './Icons';
import { WordReveal } from './WordReveal';

interface CaseStudy {
  innName: string;
  location: string;
  owner: string;
  role: string;
  metric: string;
  before: string;
  outcome: string;
}

const CASES: CaseStudy[] = [
  {
    innName: 'Pousada Pedra Clara',
    location: 'Monte Verde, MG · 14 chalés',
    owner: 'Henrique Alencar',
    role: 'Proprietário',
    metric: '+64% reservas diretas em 4 meses',
    before: '78% das diárias entravam via Booking e Airbnb pagando 17% a 19% de taxa.',
    outcome:
      'Com o novo site direto + atendimento automático de madrugada no WhatsApp, recuperamos R$ 11.400/mês que antes iam para comissões.',
  },
  {
    innName: 'Vila Maré Boutique',
    location: 'São Sebastião, SP · 10 suítes',
    owner: 'Camila Duarte',
    role: 'Gestora de Hospedagem',
    metric: '42% mais fechamentos fora do horário comercial',
    before: 'Visitantes do Instagram mandavam mensagem às 22h e fechavam em outra pousada até a manhã seguinte.',
    outcome:
      'O hóspede agora consulta disponibilidade no site ou recebe resposta instantânea com fotos e link Pix, dobrando o retorno de mídia paga.',
  },
  {
    innName: 'Estância Vale Verde',
    location: 'Bento Gonçalves, RS · 18 suítes',
    owner: 'Eduardo Silveira',
    role: 'Sócio-diretor',
    metric: '+19 pts de ocupação na baixa temporada',
    before: 'Dependíamos de promoções agressivas nas plataformas para preencher dias úteis entre abril e junho.',
    outcome:
      'Passamos a captar o contato direto de cada hóspede e preencher meios de semana com pacotes próprios de enoturismo sem intermediários.',
  },
];

export function ProofAndTrustSection() {
  return (
    <section id="resultados" className="bg-white py-16 md:py-24 border-b border-zinc-200/80">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
            Resultados na Prática
          </p>
          <WordReveal
            as="h2"
            className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[1.02]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
            segments={[
              { text: 'Autonomia operacional no' },
              { text: 'fechamento do mês', highlight: true },
              { text: '.' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CASES.map((item) => (
            <article
              key={item.innName}
              className="rounded-xl border border-zinc-200 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono tabular-nums text-sm font-semibold text-[#111110] bg-[#FACC15]/55 px-2.5 py-1 rounded inline-block">
                  {item.metric}
                </p>

                <h3 className="mt-4 font-display uppercase tracking-tight text-xl md:text-2xl font-semibold text-[#111110]">
                  {item.innName}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">{item.location}</p>

                <div className="mt-5 space-y-3 text-sm leading-relaxed">
                  <p className="text-zinc-500">
                    <span className="font-medium text-[#111110]">Antes: </span>
                    {item.before}
                  </p>
                  <p className="text-zinc-700">
                    <span className="font-medium text-[#111110]">Resultado: </span>
                    {item.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200 text-xs">
                <p className="font-semibold text-[#111110]">{item.owner}</p>
                <p className="text-zinc-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Real minimalist integration & trust ecosystem bar */}
        <div className="mt-14 pt-10 border-t border-zinc-200">
          <p className="text-xs font-medium text-zinc-500 mb-6">
            Integrações reais, pagamentos diretos e infraestrutura verificada
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <AirbnbIcon className="w-5 h-5 text-[#111110] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111110] truncate">Airbnb</p>
                <p className="text-[11px] text-zinc-500 truncate">Sync de datas</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <BookingIcon className="w-5 h-5 text-[#111110] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111110] truncate">Booking.com</p>
                <p className="text-[11px] text-zinc-500 truncate">Canal integrado</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <GoogleIcon className="w-5 h-5 text-[#111110] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111110] truncate">Google Perfil</p>
                <p className="text-[11px] text-zinc-500 truncate">Busca direta</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <WhatsAppIcon className="w-5 h-5 text-[#111110] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111110] truncate">WhatsApp</p>
                <p className="text-[11px] text-zinc-500 truncate">Atendimento 24h</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <PixIcon className="w-5 h-5 text-[#111110] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111110] truncate">Pix Direto</p>
                <p className="text-[11px] text-zinc-500 truncate">Caixa imediato</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <SslTrustIcon className="w-5 h-5 text-[#111110] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#111110] truncate">SSL &amp; LGPD</p>
                <p className="text-[11px] text-zinc-500 truncate">Checkout seguro</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
