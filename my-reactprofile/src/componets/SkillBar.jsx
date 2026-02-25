import { useState, useEffect } from "react";

export default function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(level), 500 + delay);
    return () => clearTimeout(t);
  }, [level, delay]);

  return (
    <div className="skill">
      <div className="skill__head">
        <span className="skill__name">{name}</span>
        <span className="skill__pct">{level}%</span>
      </div>
      <div className="skill__track">
        <div className="skill__fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}