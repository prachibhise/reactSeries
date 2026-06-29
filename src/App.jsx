import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>React Introduction Dashboard</h1>

      <section className="card">
        <h2>Introduction</h2>
        <p>Name: Pranjal Bhise</p>
        <p>Education: Diploma in Computer Engineering</p>
        <p>I am passionate about coding and learning new technologies.</p>
      </section>

      <section className="card">
        <h2>Learning Goals</h2>
        <ul>
          <li>Master React JS</li>
          <li>Build Full Stack Projects</li>
          <li>Improve Problem Solving Skills</li>
        </ul>
      </section>

      <section className="card">
        <h2>Hobbies</h2>
        <ul>
          <li>Coding</li>
          <li>Gym</li>
          <li>Gaming</li>
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
        </div>
      </section>
    </div>
  );
}

export default App;

  
