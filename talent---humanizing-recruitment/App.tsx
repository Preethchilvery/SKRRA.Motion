import React from 'react';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';

const App: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <Background />
      <Header />
      <Hero />
    </div>
  );
};

export default App;