import { ArrowRight } from 'lucide-react';
import { AirbnbIcon, BookingIcon } from './Icons';
import { WordReveal } from './WordReveal';

export type OtaChannel = 'booking' | 'airbnb' | 'mixed';

export interface SimulatorValues {
  rooms: number;
  avgRate: number;
  occupancy: number;
  otaShare: number;
  channel: OtaChannel;
}

export interface SimulatorResult {
  occupiedRoomNights: number;
  monthlyRevenue: number;
  otaCommissionMonthly: number;
  otaCommissionAnnual: number;
  recoveredMonthly: number;
  recoveredAnnual: number;
  feeRate: number;
}

export function calculateSimulator(values: SimulatorValues): SimulatorResult {
  const feeMap: Record<OtaChannel, number> = {
    airbnb: 15.5,
    booking: 18,
    mixed: 17,
  };
  const feeRate = feeMap[values.channel];
  const occupiedRoomNights = Math.round(values.rooms * 30 * (values.occupancy / 100));
  const monthlyRevenue = occupiedRoomNights * values.avgRate;
  const otaRevenue = monthlyRevenue * (values.otaShare / 100);
  const otaCommissionMonthly = Math.round(otaRevenue * (feeRate / 100));
  const otaCommissionAnnual = otaCommissionMonthly * 12;
  const recoveredMonthly = Math.round(otaCommissionMonthly * 0.6);
  const recoveredAnnual = recoveredMonthly * 12;

  return {
    occupiedRoomNights,
    monthlyRevenue,
    otaCommissionMonthly,
    otaCommissionAnnual,
    recoveredMonthly,
    recoveredAnnual,
    feeRate,
  };
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);

interface OtaSimulatorProps {
  values: SimulatorValues;
  onChange: (next: SimulatorValues) => void;
  onApplyToForm: () => void;
}

const PRESETS: { label: string; values: SimulatorValues }[] = [
  {
    label: '8 suítes · Charme',
    values: { rooms: 8, avgRate: 480, occupancy: 58, otaShare: 70, channel: 'mixed' },
  },
  {
    label: '14 suítes · Boutique',
    values: { rooms: 14, avgRate: 640, occupancy: 65, otaShare: 65, channel: 'booking' },
  },
  {
    label: '24 suítes · Fazenda',
    values: { rooms: 24, avgRate: 790, occupancy: 60, otaShare: 55, channel: 'mixed' },
  },
];

export function OtaSimulator({ values, onChange, onApplyToForm }: OtaSimulatorProps) {
  const result = calculateSimulator(values);
  const remainingOtaRatio = 0.4; // 40% remains on OTAs after migrating 60% to direct site

  return (
    <section id="simulador" className="bg-[#FAFAFA] py-16 md:py-24 border-b border-zinc-200/80">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
              Simulador de Margem
            </p>
            <WordReveal
              as="h2"
              className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
              segments={[
                { text: 'Quanto sua pousada deixa para as' },
                { text: 'plataformas', highlight: true },
                { text: 'todo ano?' },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-zinc-200/70 p-1 rounded-lg self-start md:self-auto">
            {PRESETS.map((preset) => {
              const isActive =
                values.rooms === preset.values.rooms &&
                values.avgRate === preset.values.avgRate &&
                values.channel === preset.values.channel;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChange(preset.values)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111110] shadow-xs'
                      : 'text-zinc-600 hover:text-[#111110]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive sliders */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-zinc-200 p-6 md:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <label htmlFor="sim-rooms" className="text-sm font-medium text-[#111110]">
                    Quantidade de suítes ou chalés
                  </label>
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#111110] bg-zinc-100 px-2.5 py-1 rounded">
                    {values.rooms} UHs
                  </span>
                </div>
                <input
                  id="sim-rooms"
                  type="range"
                  min={4}
                  max={45}
                  step={1}
                  value={values.rooms}
                  onChange={(e) => onChange({ ...values, rooms: Number(e.target.value) })}
                  className="neovian-range"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <label htmlFor="sim-rate" className="text-sm font-medium text-[#111110]">
                    Diária média da pousada
                  </label>
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#111110] bg-zinc-100 px-2.5 py-1 rounded">
                    {formatBRL(values.avgRate)}
                  </span>
                </div>
                <input
                  id="sim-rate"
                  type="range"
                  min={200}
                  max={2000}
                  step={20}
                  value={values.avgRate}
                  onChange={(e) => onChange({ ...values, avgRate: Number(e.target.value) })}
                  className="neovian-range"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <label htmlFor="sim-occ" className="text-sm font-medium text-[#111110]">
                    Taxa de ocupação média mensal
                  </label>
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#111110] bg-zinc-100 px-2.5 py-1 rounded">
                    {values.occupancy}%
                  </span>
                </div>
                <input
                  id="sim-occ"
                  type="range"
                  min={25}
                  max={95}
                  step={1}
                  value={values.occupancy}
                  onChange={(e) => onChange({ ...values, occupancy: Number(e.target.value) })}
                  className="neovian-range"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <label htmlFor="sim-ota" className="text-sm font-medium text-[#111110]">
                    Reservas vindas de OTAs (Airbnb / Booking)
                  </label>
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#111110] bg-zinc-100 px-2.5 py-1 rounded">
                    {values.otaShare}%
                  </span>
                </div>
                <input
                  id="sim-ota"
                  type="range"
                  min={20}
                  max={95}
                  step={5}
                  value={values.otaShare}
                  onChange={(e) => onChange({ ...values, otaShare: Number(e.target.value) })}
                  className="neovian-range"
                />
              </div>
            </div>

            <div className="pt-5 border-t border-zinc-200">
              <p className="text-sm font-medium text-[#111110] mb-3">
                Canal predominante nas suas reservas intermediadas
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => onChange({ ...values, channel: 'booking' })}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    values.channel === 'booking'
                      ? 'border-[#111110] bg-[#FACC15] text-[#111110]'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <BookingIcon className="w-4 h-4 shrink-0" />
                  <span>Booking (18%)</span>
                </button>

                <button
                  type="button"
                  onClick={() => onChange({ ...values, channel: 'airbnb' })}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    values.channel === 'airbnb'
                      ? 'border-[#111110] bg-[#FACC15] text-[#111110]'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <AirbnbIcon className="w-4 h-4 shrink-0" />
                  <span>Airbnb (15,5%)</span>
                </button>

                <button
                  type="button"
                  onClick={() => onChange({ ...values, channel: 'mixed' })}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    values.channel === 'mixed'
                      ? 'border-[#111110] bg-[#FACC15] text-[#111110]'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <span>Misto (17%)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live Financial Breakdown */}
          <div className="lg:col-span-5 rounded-xl bg-[#111110] text-white p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-400 pb-4 border-b border-zinc-800">
                <span>Receita bruta estimada/mês</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-white">
                  {formatBRL(result.monthlyRevenue)} ({result.occupiedRoomNights} diárias)
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-zinc-400">
                  Comissão paga às plataformas sem canal próprio ({result.feeRate}%)
                </p>
                <div className="mt-2 flex items-baseline gap-3 flex-wrap">
                  <span className="font-mono tabular-nums text-3xl md:text-4xl font-semibold text-white">
                    {formatBRL(result.otaCommissionMonthly)}
                  </span>
                  <span className="text-sm text-zinc-400">/ mês</span>
                </div>
                <p className="mt-1.5 font-mono tabular-nums text-sm text-zinc-400">
                  Em 12 meses: {formatBRL(result.otaCommissionAnnual)} perdidos em taxas
                </p>
              </div>

              {/* Visual Bar Comparison (compositor scaleX) */}
              <div className="mt-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-zinc-300">Comissão atual paga às OTAs (ano)</span>
                    <span className="font-mono tabular-nums text-zinc-200">
                      {formatBRL(result.otaCommissionAnnual)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full w-full rounded-full bg-zinc-400 origin-left transition-transform duration-300"
                      style={{ transform: 'scaleX(1)' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-zinc-300">Comissão após migrar 60% para o site direto</span>
                    <span className="font-mono tabular-nums text-zinc-300">
                      {formatBRL(Math.round(result.otaCommissionAnnual * remainingOtaRatio))}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full w-full rounded-full bg-[#FACC15] origin-left transition-transform duration-300"
                      style={{ transform: `scaleX(${remainingOtaRatio})` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-lg bg-white/8 border border-white/12 p-4">
                <p className="text-xs font-medium text-[#FACC15]">
                  Potencial recuperado direto no seu caixa (migração conservadora de 60%)
                </p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl md:text-3xl font-semibold text-white">
                  + {formatBRL(result.recoveredAnnual)}{' '}
                  <span className="text-sm font-sans font-normal text-zinc-300">por ano</span>
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Equivalente a {formatBRL(result.recoveredMonthly)} extras por mês sem aumentar sua
                  estrutura física.
                </p>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-zinc-800">
              <button
                type="button"
                onClick={onApplyToForm}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#FACC15] px-5 py-3.5 text-sm font-semibold text-[#111110] transition-colors duration-150 hover:bg-[#EAB308] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <span>Levar este diagnóstico para o WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
