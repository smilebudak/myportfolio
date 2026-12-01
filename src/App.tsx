import { Analytics } from '@vercel/analytics/react';
import { MainLayout } from './components/layout/MainLayout';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { BackToTop } from './components/ui/BackToTop';
import { hasFinePointer } from './lib/media';

const showCustomCursor = hasFinePointer();

function App() {
  return (
    <>
      <ScrollProgress />
      {showCustomCursor && <CustomCursor />}
      <Analytics />

      <MainLayout>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </MainLayout>

      <BackToTop />
    </>
  );
}

export default App;
