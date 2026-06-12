import { Github, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <p className="eyebrow">Contact</p>
        <h2>Bring us a windmill. We will bring the map.</h2>
        <p>
          Rocinante Studio partners on joyful products, creative tools, and AI-powered digital experiences.
        </p>
      </div>
      <div className="contact-links">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <Github aria-hidden="true" />
          <span>GitHub</span>
        </a>
        <a href="mailto:eastern@joycraftstudio.co.kr">
          <Mail aria-hidden="true" />
          <span>eastern@joycraftstudio.co.kr</span>
        </a>
      </div>
    </section>
  );
}
