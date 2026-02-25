import { col } from "../data";

export default function ReviewCard({ review, idx }) {
  const c = col(idx);
  return (
    <div className="r-card">
      <div
        className="r-card__stripe"
        style={{ background: `linear-gradient(90deg, ${c}, ${c}44)` }}
      />
      <div className="r-card__big-quote">"</div>
      <p className="r-card__text">"{review.text}"</p>
      <div className="r-card__author">
        <div
          className="r-card__avatar"
          style={{ background: `linear-gradient(135deg, ${c}cc, ${c}66)` }}
        >
          {review.initials}
        </div>
        <div>
          <div className="r-card__name">{review.name}</div>
          <div className="r-card__role">{review.role}</div>
        </div>
      </div>
    </div>
  );
}