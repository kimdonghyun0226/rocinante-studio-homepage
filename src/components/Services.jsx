const services = [
  {
    kicker: 'Service 01',
    title: 'Interactive Website',
    text: 'Commercial websites with motion, interaction, and a clear path from first impression to inquiry.',
  },
  {
    kicker: 'Service 02',
    title: '2D-to-3D Web Experience',
    text: 'Browser-based scenes that turn flat characters, products, or campaign assets into lightweight 3D moments.',
  },
  {
    kicker: 'Service 03',
    title: 'AI-assisted Creative Production',
    text: 'AI-supported image, copy, prototype, and iteration workflows shaped into polished brand-ready output.',
  },
  {
    kicker: 'Service 04',
    title: 'Brand Storytelling',
    text: 'Narrative systems, page structure, and visual direction for brands that need personality with discipline.',
  },
  {
    kicker: 'Service 05',
    title: 'E-commerce 3D Showroom Prototype',
    text: 'Prototype shopping experiences where products can be explored, hovered, and presented with spatial clarity.',
  },
];

export default function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>Commercial clarity, built with playful craft.</h2>
      </div>
      <div className="studio-card-grid">
        {services.map((service) => (
          <article className="studio-card" key={service.title}>
            <p className="card-kicker">{service.kicker}</p>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
