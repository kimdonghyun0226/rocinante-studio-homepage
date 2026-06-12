import { Brush, Lightbulb, Smile } from 'lucide-react';

const aboutItems = [
  {
    icon: Smile,
    title: 'Memorable Joy',
    text: '우리는 완벽하게 점잖은 회사보다, 기억에 남는 즐거움을 만드는 회사를 지향합니다.',
  },
  {
    icon: Lightbulb,
    title: 'Warm Technology',
    text: '기술은 차갑게 보일 수 있지만, 좋은 창작은 사람을 웃게 만들 수 있다고 믿습니다.',
  },
  {
    icon: Brush,
    title: 'Creative Studio',
    text: 'RocinanteStudio는 기술, 이야기, 디자인, AI를 결합해 사람에게 즐거운 경험을 만드는 창작 스튜디오입니다.',
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2>Serious craft, mischievous joy.</h2>
      </div>
      <div className="about-grid">
        {aboutItems.map(({ icon: Icon, title, text }) => (
          <article className="info-panel" key={title}>
            <Icon className="panel-icon" aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
