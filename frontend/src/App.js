import React, { useRef } from 'react';
import './App.css';
import Hero from './components/Hero';
import InteractiveLearning from './components/InteractiveLearning';
import ExampleScenarios from './components/ExampleScenarios';
import InteractivePlayground from './components/InteractivePlayground';
import KeyConcepts from './components/KeyConcepts';
import Footer from './components/Footer';

function App() {
  const interactiveRef = useRef(null);

  const scrollToInteractive = () => {
    interactiveRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App min-h-screen">
      <Hero onGetStarted={scrollToInteractive} />
      <div ref={interactiveRef}>
        <InteractiveLearning />
      </div>
      <ExampleScenarios />
      <InteractivePlayground />
      <KeyConcepts />
      <Footer />
    </div>
  );
}

export default App;