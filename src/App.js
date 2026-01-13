// src/App.js
import React from 'react';
import Header from './components/Header'; 
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import SimpleGame from './components/SimpleGame';
import './index.css'; // keeps Tailwind directives

function App() {
  return (
    <div className="bg-gray-800 min-h-screen text-white">
      <Header />
      <main className="px-4 md:px-20 py-12 space-y-24">
        <About />
        <Projects />
        <section
          id="playground"
          className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 shadow-xl"
        >
          <SimpleGame />
        </section>
        <Contact />
      </main>
    </div>
  );
}

export default App;
