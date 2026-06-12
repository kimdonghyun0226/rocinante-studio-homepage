import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Philosophy from './components/Philosophy.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Philosophy />
        <Contact />
      </main>
    </div>
  );
}
