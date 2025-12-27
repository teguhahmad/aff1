import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Features from './components/Features';
import Benefits from './components/Benefits';
import CTA from './components/CTA';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Benefits />
      <CTA />
    </div>
  );
}

export default App;
