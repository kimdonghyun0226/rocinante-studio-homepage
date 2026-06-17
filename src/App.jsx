import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import WhyRocinante from './components/WhyRocinante.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Lab from './components/Lab.jsx';
import Philosophy from './components/Philosophy.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <WhyRocinante />
        <Services />
        <Projects />
        <Lab />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
