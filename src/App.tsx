import { useCallback, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { LogoIntro } from './components/LogoIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StrategySection } from './components/StrategySection';
import { FunnelAndDemoSection } from './components/FunnelAndDemoSection';
import { ActionPlanSection } from './components/ActionPlanSection';
import { QuoteConfigurator } from './components/QuoteConfigurator';
import { Footer } from './components/Footer';

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#f4f6ff]">
      <AmbientBackdrop />
      <LogoIntro visible={introVisible} onComplete={handleIntroComplete} />
      <Navbar />

      <main className="pt-16">
        <HeroSection onReplayIntro={handleReplayIntro} />
        <StrategySection />
        <FunnelAndDemoSection />
        <ActionPlanSection />
        <QuoteConfigurator />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}
