import HeroMascot from './HeroMascot.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg-shapes" aria-hidden="true">
        <span className="shape bubble bubble-one" />
        <span className="shape bubble bubble-two" />
        <span className="shape diamond diamond-one" />
        <span className="shape diamond diamond-two" />
        <span className="shape dash dash-one" />
        <span className="shape dash dash-two" />
      </div>

      <div className="hero-copy">
        <p className="eyebrow">CREATIVE DIGITAL STUDIO</p>
        <h1>
          Joyful Ideas,
          <br />
          Playful Digital
          <br />
          Experiences.
        </h1>
        <p className="hero-lead">사람을 즐겁게 하는 창작 스튜디오</p>
        <p className="hero-sub">
          RocinanteStudio는 기술, 이야기, 디자인, AI를 결합해 기억에 남는 즐거운 경험을 만듭니다.
        </p>
        <div className="hero-actions" aria-label="Hero actions">
          <a className="button primary" href="#projects">Explore Projects</a>
          <a className="button secondary" href="#contact">Contact Us</a>
        </div>
      </div>

      <HeroMascot />
    </section>
  );
}
