import { useState, useEffect, useRef } from 'react';
import { Sidebar } from './sections/Sidebar';
import { HeroSection } from './sections/HeroSection';
import { VocabularySection } from './sections/VocabularySection';
import { VerbsSection } from './sections/VerbsSection';
import { GrammarSection } from './sections/GrammarSection';
import { DialoguesSection } from './sections/DialoguesSection';
import { PracticeSection } from './sections/PracticeSection';
import { QuizSection } from './sections/QuizSection';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const mainRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
  };

  // Auto-detect active section on scroll
  useEffect(() => {
    const sections = ['hero', 'vocabulary', 'verbs', 'grammar', 'dialogues', 'practice', 'quiz'];
    
    const handleScroll = () => {
      if (!mainRef.current) return;
      const scrollPosition = mainRef.current.scrollTop + 200;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    const main = mainRef.current;
    if (main) {
      main.addEventListener('scroll', handleScroll);
      return () => main.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Scroll to section when navigated
  useEffect(() => {
    const element = document.getElementById(activeSection);
    if (element && mainRef.current) {
      mainRef.current.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  }, [activeSection]);

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#0F1923' }}>
      <Sidebar 
        activeSection={activeSection} 
        onNavigate={handleNavigate}
      />
      
      <main 
        ref={mainRef}
        className="flex-1 overflow-y-auto ml-72"
        style={{ scrollBehavior: 'smooth' }}
      >
        <section id="hero">
          <HeroSection onNavigate={handleNavigate} />
        </section>
        
        <div className="h-1 bg-gradient-to-r from-[#FF4655] via-[#FFD700] to-[#00D4FF]" />
        
        <section id="vocabulary">
          <VocabularySection />
        </section>
        
        <div className="h-px bg-[rgba(255,70,85,0.15)]" />
        
        <section id="verbs">
          <VerbsSection />
        </section>
        
        <div className="h-px bg-[rgba(255,70,85,0.15)]" />
        
        <section id="grammar">
          <GrammarSection />
        </section>
        
        <div className="h-px bg-[rgba(255,70,85,0.15)]" />
        
        <section id="dialogues">
          <DialoguesSection />
        </section>
        
        <div className="h-px bg-[rgba(255,70,85,0.15)]" />
        
        <section id="practice">
          <PracticeSection />
        </section>
        
        <div className="h-px bg-[rgba(255,70,85,0.15)]" />
        
        <section id="quiz">
          <QuizSection />
        </section>

        {/* Footer */}
        <footer className="py-8 text-center border-t border-[rgba(255,70,85,0.15)]">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-[#FF4655] flex items-center justify-center"
              style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 70%, 80% 100%, 0 100%, 0 30%)' }}>
              <span className="font-teko text-sm font-bold text-white">V</span>
            </div>
            <span className="font-teko text-xl text-[#768079]">ESPAÑOL TÁCTICO</span>
          </div>
          <p className="text-[#768079] text-sm">Clase diseñada para estudiantes coreanos de español A1</p>
          <p className="korean-text text-xs mt-1">한국인 스페인어 A1 학생을 위해 설계된 수업</p>
          <p className="text-[#768079]/50 text-xs mt-4"> 2025 - Clase de Español con temática de Valorant</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
