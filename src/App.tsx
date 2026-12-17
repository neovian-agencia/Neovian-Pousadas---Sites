import { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { DriftWallSection } from './components/DriftWallSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OfferComparison, type SolutionPlan } from './components/OfferComparison';
import { OtaSimulator, type SimulatorValues } from './components/OtaSimulator';
import { ProofAndTrustSection } from './components/ProofAndTrustSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { WhatsAppConversionForm } from './components/WhatsAppConversionForm';

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function App() {
  const [simulatorValues, setSimulatorValues] = useState<SimulatorValues>({
    rooms: 12,
    avgRate: 540,
    occupancy: 62,
    otaShare: 65,
    channel: 'booking',
  });
  const [hasSimulated, setHasSimulated] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SolutionPlan>('site-automacao');
  const [selectedModelTitle, setSelectedModelTitle] = useState<string | null>(null);

  const handleSimulatorChange = (next: SimulatorValues) => {
    setSimulatorValues(next);
    setHasSimulated(true);
  };

  const handleApplySimulatorToForm = () => {
    setHasSimulated(true);
    scrollToSection('diagnostico');
  };

  const handleSelectModel = (title: string) => {
    setSelectedModelTitle(title);
    scrollToSection('diagnostico');
  };

  const handleSelectPlan = (plan: SolutionPlan) => {
    setSelectedPlan(plan);
    scrollToSection('diagnostico');
  };

  return (
    <div className="min-h-screen bg-white text-[#111110]">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection
          onStartSimulator={() => scrollToSection('simulador')}
          onNavigateSection={scrollToSection}
        />
        <OtaSimulator
          values={simulatorValues}
          onChange={handleSimulatorChange}
          onApplyToForm={handleApplySimulatorToForm}
        />
        <ShowcaseSection
          selectedModelTitle={selectedModelTitle}
          onSelectModel={handleSelectModel}
        />
        <DriftWallSection onSelectReference={handleSelectModel} />
        <OfferComparison selectedPlan={selectedPlan} onSelectPlan={handleSelectPlan} />
        <ProofAndTrustSection />
        <WhatsAppConversionForm
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
          selectedModelTitle={selectedModelTitle}
          simulatorValues={simulatorValues}
          hasSimulated={hasSimulated}
        />
      </main>
      <Footer />
    </div>
  );
}
