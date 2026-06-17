const experiments = [
  {
    kicker: 'Lab 01',
    title: '2D-to-3D Mascot Demo',
    text: 'A mascot interaction study for turning a flat character presence into a responsive 3D web moment.',
  },
  {
    kicker: 'Lab 02',
    title: 'AI Character Experiment',
    text: 'Character direction, personality prompts, and production tests for expressive digital companions.',
  },
  {
    kicker: 'Lab 03',
    title: '3D Product Hover Prototype',
    text: 'A compact prototype for product reveal, hover feedback, and showroom-like interaction patterns.',
  },
  {
    kicker: 'Lab 04',
    title: 'Voice + Mascot Interaction',
    text: 'A conversational interaction concept where voice, motion, and character response feel tightly connected.',
  },
];

export default function Lab() {
  return (
    <section id="lab" className="section lab-section">
      <div className="section-heading">
        <p className="eyebrow">Lab</p>
        <h2>Small experiments with product-shaped intent.</h2>
      </div>
      <div className="studio-card-grid">
        {experiments.map((experiment) => (
          <article className="studio-card" key={experiment.title}>
            <p className="card-kicker">{experiment.kicker}</p>
            <h3>{experiment.title}</h3>
            <p>{experiment.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
