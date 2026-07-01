//import { useLenis } from './hooks/useLenis';
import { MouseGlow } from './components/MouseGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Estimator } from './sections/Estimator';
import { Skills } from './sections/Skills';
import { Process } from './sections/Process';
import { Tools } from './sections/Tools';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
 // useLenis();

  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Estimator />
        <Skills />
        <Process />
        <Tools />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
