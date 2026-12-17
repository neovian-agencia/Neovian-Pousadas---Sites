import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { calculateSimulator, type SimulatorValues } from './OtaSimulator';
import type { SolutionPlan } from './OfferComparison';
import { WordReveal } from './WordReveal';

interface WhatsAppConversionFormProps {
  selectedPlan: SolutionPlan;
  onSelectPlan: (plan: SolutionPlan) => void;
  selectedModelTitle: string | null;
  simulatorValues: SimulatorValues;
  hasSimulated: boolean;
}

interface FormState {
  ownerName: string;
  innName: string;
  cityState: string;
  rooms: string;
  whatsapp: string;
}

interface FormErrors {
  ownerName?: string;
  innName?: string;
  cityState?: string;
  whatsapp?: string;
}

function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);

export function WhatsAppConversionForm({
  selectedPlan,
  onSelectPlan,
  selectedModelTitle,
  simulatorValues,
  hasSimulated,
}: WhatsAppConversionFormProps) {
  const [form, setForm] = useState<FormState>({
    ownerName: '',
    innName: '',
    cityState: '',
    rooms: String(simulatorValues.rooms),
    whatsapp: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      rooms: String(simulatorValues.rooms),
    }));
  }, [simulatorValues.rooms]);

  const simResult = calculateSimulator(simulatorValues);

  const buildWhatsAppMessage = (data: FormState) => {
    const planLabel =
      selectedPlan === 'site-automacao'
        ? 'Site de Reserva Direta + Atendimento Automático 24h (Upsell)'
        : 'Site de Reserva Direta';

    const lines = [
      `Olá, equipe Neovian! Sou ${data.ownerName.trim()}, da ${data.innName.trim()} (${data.cityState.trim()}).`,
      `Temos ${data.rooms || simulatorValues.rooms} suítes e queremos aumentar nossas reservas diretas.`,
      `Solução de interesse: ${planLabel}.`,
    ];

    if (selectedModelTitle) {
      lines.push(`Estilo de referência na vitrine 3D: ${selectedModelTitle}.`);
    }

    if (hasSimulated) {
      lines.push(
        `Simulação no site: diária média ${formatBRL(simulatorValues.avgRate)}, ocupação de ${simulatorValues.occupancy}% e ${simulatorValues.otaShare}% via OTAs (economia potencial de ${formatBRL(simResult.recoveredAnnual)}/ano).`
      );
    }

    lines.push(`Meu WhatsApp para retorno: ${data.whatsapp}.`);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const digits = form.whatsapp.replace(/\D/g, '');

    if (form.ownerName.trim().length < 2) {
      nextErrors.ownerName = 'Informe seu nome.';
    }
    if (form.innName.trim().length < 2) {
      nextErrors.innName = 'Informe o nome da pousada.';
    }
    if (form.cityState.trim().length < 3) {
      nextErrors.cityState = 'Informe cidade e estado (ex: Paraty / RJ).';
    }
    if (digits.length < 10) {
      nextErrors.whatsapp = 'Informe um WhatsApp válido com DDD.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const msg = buildWhatsAppMessage(form);
    setSubmittedMessage(msg);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  const whatsappUrl = submittedMessage
    ? `https://wa.me/?text=${encodeURIComponent(submittedMessage)}`
    : '#';

  return (
    <section id="diagnostico" className="bg-[#FAFAFA] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
              Diagnóstico Personalizado
            </p>
            <WordReveal
              as="h2"
              className="font-display font-semibold uppercase tracking-[-0.015em] text-[#111110] leading-[1.02]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              segments={[
                { text: 'Receba o plano da sua pousada no' },
                { text: 'WhatsApp', highlight: true },
                { text: '.' },
              ]}
            />
            <p className="mt-4 text-base text-zinc-600 leading-relaxed">
              Preencha os dados básicos da sua operação em menos de 1 minuto. Geramos o resumo do
              seu cenário e abrimos seu atendimento com um especialista em hospitalidade da Neovian.
            </p>

            {/* Live synced context summary (no pill boxes, clean unboxed lines) */}
            <div className="mt-8 pt-6 border-t border-zinc-200 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-zinc-500">Escopo pré-selecionado</span>
                <span className="font-semibold text-[#111110] text-right">
                  {selectedPlan === 'site-automacao'
                    ? 'Site Direto + Automação 24h'
                    : 'Site de Reserva Direta'}
                </span>
              </div>

              {selectedModelTitle && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-500">Modelo da vitrine 3D</span>
                  <span className="font-semibold text-[#111110] text-right">
                    {selectedModelTitle}
                  </span>
                </div>
              )}

              {hasSimulated && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-500">Economia estimada (simulador)</span>
                  <span className="font-mono tabular-nums font-semibold text-[#111110] bg-[#FACC15]/55 px-2 py-0.5 rounded">
                    +{formatBRL(simResult.recoveredAnnual)} / ano
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 md:p-8">
              {submittedMessage ? (
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111110] bg-[#FACC15] px-2.5 py-1 rounded">
                        <Check className="w-3.5 h-3.5" />
                        <span>Diagnóstico pronto para envio</span>
                      </p>
                      <h3 className="mt-3 font-display uppercase tracking-tight text-2xl font-semibold text-[#111110]">
                        Resumo montado para {form.innName}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="text-xs font-medium text-zinc-500 hover:text-[#111110] underline cursor-pointer shrink-0"
                    >
                      Editar dados
                    </button>
                  </div>

                  <div className="rounded-lg border border-zinc-200 bg-[#FAFAFA] p-4">
                    <p className="text-xs font-medium text-zinc-500 mb-2">
                      Mensagem que será enviada:
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-[#111110] leading-relaxed">
                      {submittedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#FACC15] px-6 py-3.5 text-sm font-semibold text-[#111110] transition-colors duration-150 hover:bg-[#EAB308]"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Enviar agora pelo WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-5 py-3.5 text-sm font-medium text-[#111110] transition-colors duration-150 hover:border-[#111110] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#111110]" />
                          <span>Texto copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar resumo</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-zinc-500">
                    Prefere e-mail? Encaminhe este diagnóstico para{' '}
                    <a
                      href={`mailto:neovianagencia@gmail.com?subject=${encodeURIComponent(
                        `Diagnóstico Neovian — ${form.innName}`
                      )}&body=${encodeURIComponent(submittedMessage)}`}
                      className="font-medium text-[#111110] underline"
                    >
                      neovianagencia@gmail.com
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="block text-sm font-medium text-[#111110] mb-2">
                      Qual solução deseja avaliar primeiro?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectPlan('site-direto')}
                        className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          selectedPlan === 'site-direto'
                            ? 'border-[#111110] bg-[#FACC15]/25 text-[#111110] font-semibold'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400'
                        }`}
                      >
                        01. Somente Site de Reserva Direta
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectPlan('site-automacao')}
                        className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors duration-150 cursor-pointer ${
                          selectedPlan === 'site-automacao'
                            ? 'border-[#111110] bg-[#FACC15]/25 text-[#111110] font-semibold'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400'
                        }`}
                      >
                        02. Site + Automação 24h (Upsell)
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="lead-owner"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Seu nome
                      </label>
                      <input
                        id="lead-owner"
                        type="text"
                        value={form.ownerName}
                        onChange={(e) => {
                          setForm({ ...form, ownerName: e.target.value });
                          if (errors.ownerName) setErrors({ ...errors, ownerName: undefined });
                        }}
                        placeholder="Ex: Mariana Costa"
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#111110] placeholder:text-zinc-400 focus:border-[#111110] focus:outline-none"
                      />
                      {errors.ownerName && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.ownerName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-inn"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Nome da pousada
                      </label>
                      <input
                        id="lead-inn"
                        type="text"
                        value={form.innName}
                        onChange={(e) => {
                          setForm({ ...form, innName: e.target.value });
                          if (errors.innName) setErrors({ ...errors, innName: undefined });
                        }}
                        placeholder="Ex: Pousada Sol Nascente"
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#111110] placeholder:text-zinc-400 focus:border-[#111110] focus:outline-none"
                      />
                      {errors.innName && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.innName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="lead-city"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Cidade / UF
                      </label>
                      <input
                        id="lead-city"
                        type="text"
                        value={form.cityState}
                        onChange={(e) => {
                          setForm({ ...form, cityState: e.target.value });
                          if (errors.cityState) setErrors({ ...errors, cityState: undefined });
                        }}
                        placeholder="Ex: Paraty / RJ"
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#111110] placeholder:text-zinc-400 focus:border-[#111110] focus:outline-none"
                      />
                      {errors.cityState && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.cityState}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-rooms"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Nº de suítes
                      </label>
                      <input
                        id="lead-rooms"
                        type="number"
                        min={1}
                        max={200}
                        value={form.rooms}
                        onChange={(e) => setForm({ ...form, rooms: e.target.value })}
                        className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 font-mono tabular-nums text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-whatsapp"
                      className="block text-sm font-medium text-[#111110] mb-1.5"
                    >
                      Seu WhatsApp com DDD
                    </label>
                    <input
                      id="lead-whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) => {
                        setForm({ ...form, whatsapp: formatPhoneBR(e.target.value) });
                        if (errors.whatsapp) setErrors({ ...errors, whatsapp: undefined });
                      }}
                      placeholder="(11) 99999-9999"
                      className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 font-mono tabular-nums text-sm text-[#111110] placeholder:text-zinc-400 focus:border-[#111110] focus:outline-none"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.whatsapp}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 rounded-md bg-[#FACC15] px-6 py-4 text-sm md:text-base font-semibold text-[#111110] transition-colors duration-150 hover:bg-[#EAB308] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      <span>Gerar diagnóstico e enviar no WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
