import React from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';
import { resumeData } from './data/resumeData';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      
      <Header personal={resumeData.personal} />
      
      <main id="content" className="container max-w-4xl mx-auto px-5" role="main">
        <Summary summary={resumeData.summary} />
        <Experience experience={resumeData.experience} />
        <Projects projects={resumeData.projects} />
        <Skills skills={resumeData.skills} />
        <Education education={resumeData.education} />
      </main>
      
      <Footer name={resumeData.personal.name} />
    </div>
  );
}

export default App
