import { col } from "../data";

export default function ProjectCard({
  title,
  category,
  desc,
  tags,
  year,
  idx,
  image,
  demo,
  github,
}) {
  const c = col(idx);

  return (
    <article className="p-card">
      <a href={demo} target="_blank" rel="noreferrer" className="p-card__image">
        <img src={image} alt={`${title} preview`} />
      </a>

      <div
        className="p-card__stripe"
        style={{ background: `linear-gradient(90deg, ${c}, ${c}55)` }}
      />

      <div className="p-card__top">
        <span
          className="p-card__cat"
          style={{ color: c, borderColor: `${c}55` }}
        >
          {category}
        </span>
        <span className="p-card__year">{year}</span>
      </div>

      <h3 className="p-card__title">{title}</h3>
      <p className="p-card__desc">{desc}</p>

      <div className="p-card__tags">
        {tags.map((t) => (
          <span key={t} className="p-card__tag">{t}</span>
        ))}
      </div>

      
      <div className="p-card__actions">
        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          className="btn btn--primary btn--sm"
        >
          🚀 Live Demo
        </a>

        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="btn btn--ghost btn--sm"
        >
          💻 GitHub
        </a>
      </div>
    </article>
  );
}
