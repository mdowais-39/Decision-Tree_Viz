import React, { useRef } from 'react';
import './App.css';
import Hero from './components/Hero';
import ExampleScenarios from './components/ExampleScenarios';
import InteractivePlayground from './components/InteractivePlayground';
import KeyConcepts from './components/KeyConcepts';
import Footer from './components/Footer';

function App() {
  const examplesRef = useRef(null);

  const scrollToExamples = () => {
    examplesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App min-h-screen">
      <Hero onGetStarted={scrollToExamples} />
      <div ref={examplesRef}>
        <ExampleScenarios />
      </div>
      <InteractivePlayground />
      <KeyConcepts />
      <Footer />
    </div>
  );
}

export default App;
