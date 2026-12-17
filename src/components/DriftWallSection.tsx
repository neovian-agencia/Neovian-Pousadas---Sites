import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DriftWall, type DriftWallItem } from './DriftWall';
import { WordReveal } from './WordReveal';

const WALL_ITEMS: DriftWallItem[] = [
  {
    image: '/src/assets/images/hero_pousada_boutique_1797477224312.jpg',
    title: 'Pousada Maré Alta · Litoral SP',
    caption: 'Motor direto com Pix imediato · +62% reservas sem OTA',
  },
  {
    image: '/src/assets/images/pousada_serra_chales_1797477226646.jpg',
    title: 'Chalés Alto da Serra · MG',
    caption: 'Seleção individual por cabana e atendimento 24h no WhatsApp',
  },
  {
    image: '/src/assets/images/pousada_casarao_historico_1797477224347.jpg',
    title: 'Casarão Tiradentes · Patrimônio',
    caption: 'SEO local para captar hóspedes direto na busca do Google',
  },
  {
    image: '/src/assets/images/pousada_ecolodge_spa_1797477225214.jpg',
    title: 'Refúgio Mata Atlântica · Eco-Spa',
    caption: 'Pacotes de bem-estar de 4 a 7 noites fechados sem intermediação',
  },
  {
    image: '/src/assets/images/pousada_fazenda_campo_1797477226770.jpg',
    title: 'Estância Boa Vista · Turismo Rural',
    caption: 'Calendário de feriados com cálculo automático por família',
  },
  {
    image: '/src/assets/images/pousada_vinicola_charme_1797477228059.jpg',
    title: 'Quinta dos Vinhedos · Serra Gaúcha',
    caption: 'Upsell de jantar harmonizado integrado ao checkout da suíte',
  },
  {
    image: '/src/assets/images/pousada_serra_chales_1797477226646.jpg',
    title: 'Cabanas Pedra Branca · Inverno',
    caption: 'Recuperação de orçamentos abandonados no WhatsApp em minutos',
  },
  {
    image: '/src/assets/images/hero_pousada_boutique_1797477224312.jpg',
    title: 'Vila Coral · Pé na Areia BA',
    caption: 'Comparador transparente direto vs. tarifa inflada das plataformas',
  },
  {
    image: '/src/assets/images/pousada_vinicola_charme_1797477228059.jpg',
    title: 'Casa da Colina · Enoturismo',
    caption: 'Base própria de hóspedes recorrentes para baixa temporada',
  },
  {
    image: '/src/assets/images/pousada_ecolodge_spa_1797477225214.jpg',
    title: 'Santuário Serra do Mar · Retiro',
    caption: 'Sincronização iCal bidirecional para zero conflito de agenda',
  },
  {
    image: '/src/assets/images/pousada_casarao_historico_1797477224347.jpg',
    title: 'Solar dos Arcos · Centro Histórico',
    caption: 'Velocidade mobile abaixo de 1,2s para cliques de tráfego pago',
  },
  {
    image: '/src/assets/images/pousada_fazenda_campo_1797477226770.jpg',
    title: 'Fazenda Ribeirão · Campo Limpo',
    caption: 'Mais reservas diretas nos dias úteis com campanhas sazonais',
  },
];

interface DriftWallSectionProps {
  onSelectReference: (title: string) => void;
}

export function DriftWallSection({ onSelectReference }: DriftWallSectionProps) {
  const [hoveredItem, setHoveredItem] = useState<DriftWallItem | null>(null);

  return (
    <section id="mural" className="bg-white py-16 md:py-24 border-b border-zinc-200/80 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
              Ecossistema de Projetos
            </p>
            <WordReveal
              as="h2"
              className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
              segments={[
                { text: 'Mural vivo de' },
                { text: 'pousadas reais', highlight: true },
                { text: 'que já operam com canal próprio.' },
              ]}
            />
          </div>

          <p className="text-sm text-zinc-600 max-w-sm leading-relaxed">
            Passe o cursor sobre qualquer tela para pausar a coluna e inspecionar a estratégia de
            conversão aplicada em cada região.
          </p>
        </div>

        <div className="relative h-[460px] md:h-[560px] w-full rounded-2xl border border-zinc-200/70 bg-white overflow-hidden">
          <DriftWall
            items={WALL_ITEMS}
            columns={5}
            tileWidth={200}
            tileHeight={132}
            gap={18}
            tilt={16}
            turn={-14}
            perspective={1200}
            depth={120}
            speed={38}
            direction="up"
            variance={0.45}
            parallax={0.55}
            lift={64}
            fade={0.6}
            dim={0.88}
            overlayColor="#ffffff"
            radius={14}
            roll={0}
            pauseOnHover={false}
            grayscale={false}
            onActiveChange={setHoveredItem}
            onItemSelect={(item) => onSelectReference(item.title)}
          />
        </div>

        {/* Live hovered item bar */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-200 pt-4 min-h-[52px]">
          <div className="min-w-0">
            {hoveredItem ? (
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-lg uppercase font-semibold text-[#111110]">
                  {hoveredItem.title}
                </span>
                <span className="text-sm text-zinc-600">{hoveredItem.caption}</span>
              </div>
            ) : (
              <p className="text-sm text-zinc-500">
                Clique em qualquer projeto no mural para levar essa referência para o seu diagnóstico.
              </p>
            )}
          </div>

          <a
            href="#solucoes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111110] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Comparar escopo de entrega</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
