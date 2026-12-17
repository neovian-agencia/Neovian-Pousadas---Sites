import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { CircularCarousel, type CarouselItem, type CircularCarouselHandle } from './CircularCarousel';
import { WordReveal } from './WordReveal';

export interface PousadaShowcaseModel extends CarouselItem {
  segment: string;
  conversionFocus: string;
  keyFeature: string;
}

export const POUSADA_MODELS: PousadaShowcaseModel[] = [
  {
    id: 'litoral-boutique',
    src: '/src/assets/images/hero_pousada_boutique_1797477224312.jpg',
    alt: 'Modelo de site para pousada boutique litorânea com deck e piscina',
    title: 'Litoral Boutique',
    subtitle: 'Praia & Pé na Areia',
    segment: 'Pousadas de Praia e Costa',
    conversionFocus:
      'Motor de reserva em 2 cliques destacando pacotes de fim de semana e pagamento via Pix sem taxa.',
    keyFeature: 'Comparador visual direto vs. diária em OTA integrado no checkout',
  },
  {
    id: 'serra-chales',
    src: '/src/assets/images/pousada_serra_chales_1797477226646.jpg',
    alt: 'Modelo de site para chalés na serra com arquitetura em madeira e lareira',
    title: 'Chalés da Serra',
    subtitle: 'Montanha & Inverno',
    segment: 'Chalés, Cabanas e Serra',
    conversionFocus:
      'Seleção visual por cabana individual com calendário sincronizado ao Airbnb para evitar duplicidade.',
    keyFeature: 'Upsell de decoração romântica, fondue e cestas direto na reserva',
  },
  {
    id: 'casarao-historico',
    src: '/src/assets/images/pousada_casarao_historico_1797477224347.jpg',
    alt: 'Modelo de site para pousada casarão histórico com jardim colonial',
    title: 'Casarão Histórico',
    subtitle: 'Charme & Patrimônio',
    segment: 'Pousadas de Charme e Centro Histórico',
    conversionFocus:
      'Narrativa editorial por categoria de suíte que justifica diária cheia sem depender de descontos.',
    keyFeature: 'SEO local estruturado para captar hóspedes que pesquisam o destino no Google',
  },
  {
    id: 'ecolodge-spa',
    src: '/src/assets/images/pousada_ecolodge_spa_1797477225214.jpg',
    alt: 'Modelo de site para eco-lodge e spa cercado por mata atlântica',
    title: 'Eco-Lodge & Spa',
    subtitle: 'Natureza & Bem-Estar',
    segment: 'Refúgios Ecológicos e Wellness',
    conversionFocus:
      'Fluxo de pré-reserva para estadias prolongadas com roteiro personalizado e contato imediato.',
    keyFeature: 'Atendimento automático 24h respondendo dúvidas sobre trilhas e terapias',
  },
  {
    id: 'fazenda-campo',
    src: '/src/assets/images/pousada_fazenda_campo_1797477226770.jpg',
    alt: 'Modelo de site para hotel fazenda e pousada rural com varanda panorâmica',
    title: 'Fazenda & Campo',
    subtitle: 'Família & Feriados',
    segment: 'Hotéis Fazenda e Turismo Rural',
    conversionFocus:
      'Pacotes fechados de feriados e férias escolares com cálculo automático por adulto e criança.',
    keyFeature: 'Captura de base de famílias para campanhas de retorno em baixa temporada',
  },
  {
    id: 'vinicola-charme',
    src: '/src/assets/images/pousada_vinicola_charme_1797477228059.jpg',
    alt: 'Modelo de site para pousada vinícola com terraço sobre vinhedos',
    title: 'Refúgio das Vinhas',
    subtitle: 'Enoturismo & Gastronomia',
    segment: 'Pousadas Gastronômicas e Vinícolas',
    conversionFocus:
      'Integração de hospedagem com reserva de jantar harmonizado ou degustação no mesmo checkout.',
    keyFeature: 'Aumento de ticket médio por reserva além da diária básica',
  },
];

interface ShowcaseSectionProps {
  selectedModelTitle: string | null;
  onSelectModel: (modelTitle: string) => void;
}

export function ShowcaseSection({ selectedModelTitle, onSelectModel }: ShowcaseSectionProps) {
  const carouselRef = useRef<CircularCarouselHandle>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeModel = POUSADA_MODELS[activeIndex] || POUSADA_MODELS[0];
  const isChosen = selectedModelTitle === activeModel.title;

  return (
    <section id="modelos" className="bg-white py-16 md:py-24 border-b border-zinc-200/80">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
              Vitrine de Layouts 3D
            </p>
            <WordReveal
              as="h2"
              className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
              segments={[
                { text: 'Cada estilo de pousada pede um' },
                { text: 'fluxo de reserva', highlight: true },
                { text: 'sob medida.' },
              ]}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => carouselRef.current?.stepBy(-1)}
              aria-label="Modelo anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-[#111110] transition-colors duration-150 hover:border-[#111110] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-mono tabular-nums text-xs text-zinc-500 px-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(POUSADA_MODELS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => carouselRef.current?.stepBy(1)}
              aria-label="Próximo modelo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-[#111110] transition-colors duration-150 hover:border-[#111110] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D CircularCarousel optimized (no cursor-follow parallax, adapted for white canvas) */}
        <div
          data-cursor="Arrastar"
          className="mt-8 relative w-full h-[380px] sm:h-[430px] md:h-[460px]"
        >
          <CircularCarousel
            ref={carouselRef}
            items={POUSADA_MODELS}
            preset="cylinder"
            intro="rise"
            cardWidth={220}
            aspectRatio={1}
            speed={10}
            gap={26}
            tilt={-4}
            curve={1}
            perspective={2500}
            autoplay="drift"
            direction="left"
            momentum={0.6}
            snap
            pauseOnHover
            focusOnClick
            draggable
            stretch={0.35}
            fadeColor="#ffffff"
            depthFade={0.25}
            innerShade={0.14}
            cornerRadius={14}
            onChange={setActiveIndex}
          />
        </div>

        {/* Active Model Architectural Brief */}
        <div className="mt-6 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <span className="text-[#111110] font-semibold">{activeModel.segment}</span>
                <span aria-hidden="true">·</span>
                <span>{activeModel.subtitle}</span>
              </div>
              <h3 className="mt-1.5 font-display uppercase tracking-tight text-2xl md:text-3xl font-semibold text-[#111110]">
                {activeModel.title}
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-zinc-600 leading-relaxed max-w-2xl">
                {activeModel.conversionFocus}
              </p>
              <p className="mt-3 text-xs md:text-sm font-medium text-[#111110]">
                Recurso-chave: <span className="font-normal text-zinc-600">{activeModel.keyFeature}</span>
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => onSelectModel(activeModel.title)}
                className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isChosen
                    ? 'bg-[#111110] text-white'
                    : 'bg-[#FACC15] text-[#111110] hover:bg-[#EAB308]'
                }`}
              >
                {isChosen ? (
                  <>
                    <Check className="w-4 h-4 text-[#FACC15]" />
                    <span>Referência selecionada</span>
                  </>
                ) : (
                  <>
                    <span>Usar este estilo como referência</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              <p className="text-xs text-zinc-500 lg:text-right">
                Arraste o carrossel ou clique em qualquer modelo acima para inspecionar.
              </p>
            </div>
          </div>
        </div>

        {/* Quick index selector dots */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {POUSADA_MODELS.map((model, idx) => (
            <button
              key={model.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                carouselRef.current?.focusIndex(idx);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                idx === activeIndex
                  ? 'bg-[#111110] text-white'
                  : 'text-zinc-600 hover:text-[#111110] hover:bg-zinc-100'
              }`}
            >
              {model.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
