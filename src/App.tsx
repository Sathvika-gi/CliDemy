import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { WorldId } from './data/clidemyData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CharactersSection } from './components/CharactersSection';
import { LearningWorldsSection } from './components/LearningWorldsSection';
import { StoriesSection } from './components/StoriesSection';
import { ClimateQuizSection } from './components/ClimateQuizSection';
import { MissionFooter } from './components/MissionFooter';
import { WaveDivider } from './components/StorybookDecorations';

const OBSERVED_SECTIONS = ['hero', 'characters', 'worlds', 'stories', 'quiz'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedWorldFilter, setSelectedWorldFilter] = useState<WorldId | 'all'>('all');
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);

  // Respect system prefers-reduced-motion initially
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setReduceMotion(true);
    }
    const handleChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Track currently visible homepage section for active nav indicator
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleSelectWorldShorts = (worldId: WorldId) => {
    setSelectedWorldFilter(worldId);
    scrollToSection('stories');
  };

  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
      <div className={reduceMotion ? 'reduce-motion flex min-h-screen flex-col bg-[#F6FBF8]' : 'flex min-h-screen flex-col bg-[#F6FBF8]'}>
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main className="flex-1">
          <HeroSection
            onExploreWorlds={() => scrollToSection('worlds')}
            onStartQuiz={() => scrollToSection('quiz')}
            onMeetCharacters={() => scrollToSection('characters')}
          />

          {/* Section 2: Meet Riya, Dr. Root & Living Earth (matches www.clidemy.com order) */}
          <WaveDivider fillColor="#EEF8F2" variant="hill" className="bg-[#E6F7EC]" />
          <CharactersSection
            onStartLearning={() => scrollToSection('worlds')}
            onExploreShorts={() => scrollToSection('stories')}
          />

          {/* Section 3: Explore the Miniature Worlds of CliDemy */}
          <WaveDivider fillColor="#F6FBF8" variant="double" className="bg-[#EEF8F2]" />
          <LearningWorldsSection onSelectWorldShorts={handleSelectWorldShorts} />

          {/* Section 4: Shorts Universe */}
          <WaveDivider fillColor="#F8FBFF" variant="hill" className="bg-[#F6FBF8]" />
          <StoriesSection
            selectedWorldFilter={selectedWorldFilter}
            onChangeFilter={setSelectedWorldFilter}
            onJumpToQuiz={() => scrollToSection('quiz')}
          />

          {/* Section 5: 30-Second Climate Quiz */}
          <WaveDivider fillColor="#EDF8F1" variant="double" className="bg-[#F8FBFF]" />
          <ClimateQuizSection />
        </main>

        {/* Section 6: Ready to Take Real Climate Action? & CliDemy Footer */}
        <MissionFooter
          onNavigate={scrollToSection}
          onSelectRealmFilter={(worldId) => {
            setSelectedWorldFilter(worldId);
            scrollToSection('worlds');
          }}
        />
      </div>
    </MotionConfig>
  );
}
