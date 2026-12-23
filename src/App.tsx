import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CareerAxisSection } from './components/CareerAxisSection';
import { TargetSection } from './components/TargetSection';
import { WorkLocationSection } from './components/WorkLocationSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <PortfolioSection />
        <ExperienceSection />
        <SkillsSection />
        <CareerAxisSection />
        <TargetSection />
        <WorkLocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
