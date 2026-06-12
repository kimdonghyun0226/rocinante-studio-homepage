const values = [
  ['Joy', 'Make the first reaction lighter, warmer, and worth remembering.'],
  ['Imagination', 'Mix story, technology, and odd ideas until something new appears.'],
  ['Playfulness', 'Give interfaces a wink, a rhythm, and a reason to explore.'],
  ['Craft', 'Keep the fun precise, polished, and useful.'],
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="section philosophy-section">
      <div className="section-heading">
        <p className="eyebrow">Philosophy</p>
        <h2>Fun works better when it is crafted.</h2>
      </div>
      <div className="value-list">
        {values.map(([title, text], index) => (
          <article className="value-row" key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
