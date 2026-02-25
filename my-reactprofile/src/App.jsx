import { useState, useEffect } from "react";
import "./YolandaProfile.css";

import SkillBar from "./componets/SkillBar";
import ProjectCard from "./componets/ProjectCard";
import ReviewCard from "./componets/ReviewCard";
import { PERSONAL, SKILLS, PROJECTS, REVIEWS, FILTERS, NAV_LINKS, SOCIALS, col } from "./data";

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────

export default function YolandaProfile() {
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("All");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  const displayed =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const prev = () => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setReviewIdx((i) => (i + 1) % REVIEWS.length);

  return (
    <div className="page">

      {/* ── Ambient background ── */}
      <div className="ambient" aria-hidden="true">
        <div className="ambient__orb ambient__orb--1" />
        <div className="ambient__orb ambient__orb--2" />
        <div className="ambient__orb ambient__orb--3" />
        <div className="ambient__grain" />
      </div>

      {/* ── Navigation ── */}
      <nav className="nav">
        <div className="nav__logo">
          <div className="nav__badge">YM</div>
          <span className="nav__wordmark">Yolanda Muchineripi</span>
        </div>
        <div className="nav__menu">
          {NAV_LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav__link">{l}</a>
          ))}
          <a href="/cv-yolanda-muchineripi.pdf" download className="btn btn--primary btn--sm">
            ↓ CV
          </a>
        </div>
      </nav>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <div className="container">
        <section id="about" className={`hero ${visible ? "is-visible" : ""}`}>

          {/* Left */}
          <div>
            <div className="hero__kicker">
              <span className="hero__kicker-pulse" />
              <span className="hero__kicker-text">Available for Projects</span>
            </div>

            <h1 className="hero__name">
              Yolanda
              <span className="hero__name-fire">Muchineripi</span>
            </h1>

            <p className="hero__title-tag">
              Full-Stack Web Developer
            </p>

            <p className="hero__bio">
              My name is <strong style={{ color: "var(--c-text)", fontWeight: 500 }}>Yolanda Muchineripi</strong>, and I am a passionate, driven individual with a love for creativity, learning, and personal growth. I build fast, beautiful, and accessible digital products — bringing a positive attitude and strong commitment to excellence whether working solo or in a team.
            </p>

            <div className="hero__actions">
              <a href="#contact" className="btn btn--primary">Get In Touch</a>
              <a href="/cv-yolanda-muchineripi.pdf" download className="btn btn--ghost">
                ↓ Download CV
              </a>
              <a href="#work" className="hero__scroll-hint">See my work ↓</a>
            </div>

            <div className="hero__stats">
              {[
                { num: "2", lbl: "Years Learning" },
                { num: "10+", lbl: "Projects Built" },
                { num: "2", lbl: "Languages" },
                { num: "∞", lbl: "Creative Drive" },
              ].map(({ num, lbl }) => (
                <div key={lbl}>
                  <div className="stat__num">{num}</div>
                  <div className="stat__lbl">{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Photo Card */}
          <div className="hero__card">
            <div className="hero__photo-box">
              {!imgError ? (
                <img
                  src="img/yolanda.png"
                  alt="Yolanda Muchineripi"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="hero__photo-fallback"><img src="/yolanda.png" alt="Yolanda Muchineripi fallback" /></span>
              )}
              <div className="hero__photo-tag">📍 Harare, Zimbabwe</div>
            </div>

            <div className="hero__info-list">
              <div className="hero__info-row">
                <span className="hero__info-icon">📞</span>
                <a href="tel:+263712716414">+263 712 716 414</a>
              </div>
              <div className="hero__info-row">
                <span className="hero__info-icon">💬</span>
                <a href="https://wa.me/263784334087" target="_blank" rel="noreferrer">
                  WhatsApp: +263 784 334 087
                </a>
              </div>
              <div className="hero__info-row">
                <span className="hero__info-icon">✉️</span>
                <a href="mailto:ykmuchineripi@gmail.com">ykmuchineripi@gmail.com</a>
              </div>
              <div className="hero__info-row">
                <span className="hero__info-icon">💼</span>
                <a href="https://www.linkedin.com/in/yolandamuchineripi" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
              <div className="hero__info-row">
                <span className="hero__info-icon">🎵</span>
                <a href="https://www.tiktok.com/@yolahkimber06" target="_blank" rel="noreferrer">
                  TikTok
                </a>
              </div>
            </div>
          </div>

        </section>
      </div>

      {/* ══════════════════════════════════════
          ABOUT + SKILLS
      ══════════════════════════════════════ */}
      <div className="container">
        <section className="section">
          <div className="section__rule" />
          <div className="about-grid">

            {/* Personal details */}
            <div>
              <p className="section__eyebrow section__eyebrow--gold">◆ Personal Details</p>
              <h2 className="section__heading" style={{ marginBottom: "1.5rem" }}>About Me</h2>

              <p className="about__body">
                I believe in continuous learning and always strive to improve my skills in technology, communication, and design. I enjoy working on projects that challenge me to think critically and use my imagination to create meaningful results.
              </p>
              <p className="about__body">
                Whether working independently or collaborating in a team, I bring a positive attitude and a strong commitment to excellence.
              </p>

              <div className="about__tags">
                {["Open to Freelance", "Remote-Friendly", "Mentorship", "Open Source"].map((t) => (
                  <span key={t} className="about__tag">{t}</span>
                ))}
              </div>

              <table className="details-table" style={{ marginTop: "2rem" }}>
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {PERSONAL.map(({ field, value }) => (
                    <tr key={field}>
                      <td>{field}</td>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Skills */}
            <div>
              <p className="section__eyebrow section__eyebrow--orange">◆ Technical Skills</p>
              <h2 className="section__heading" style={{ marginBottom: "1.8rem" }}>What I Build</h2>
              <div className="skills-list">
                {SKILLS.map((s, i) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 100} />
                ))}
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* ══════════════════════════════════════
          PROJECTS
      ══════════════════════════════════════ */}
      <div className="container">
        <section id="work" className="section">
          <div className="section__rule" />
          <div className="work-bar">
            <div>
              <p className="section__eyebrow section__eyebrow--pink">◆ Selected Work</p>
              <h2 className="section__heading">10 Projects</h2>
            </div>
            <div className="filters">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`filter ${filter === f ? "is-active" : ""}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {displayed.map((p, i) => (
              <ProjectCard key={p.title} {...p} idx={i} />
            ))}
          </div>
        </section>
      </div>

      {/* ══════════════════════════════════════
          REVIEWS
      ══════════════════════════════════════ */}
      <div className="container">
        <section id="reviews" className="section">
          <div className="section__rule" />
          <p className="section__eyebrow section__eyebrow--mag">◆ Client Reviews</p>
          <h2 className="section__heading">What Clients Say</h2>

          <div className="review-stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className="review-star">★</span>
            ))}
          </div>

          <ReviewCard review={REVIEWS[reviewIdx]} idx={reviewIdx} />

          <div className="review-nav">
            <button className="r-nav__btn" onClick={prev} aria-label="Previous review">←</button>
            <div className="r-nav__dots">
              {REVIEWS.map((_, i) => (
                <div
                  key={i}
                  className={`r-nav__dot ${i === reviewIdx ? "is-active" : "is-passive"}`}
                  style={{ background: i === reviewIdx ? col(i) : undefined }}
                  onClick={() => setReviewIdx(i)}
                />
              ))}
            </div>
            <button className="r-nav__btn" onClick={next} aria-label="Next review">→</button>
            <span className="r-nav__count">{reviewIdx + 1} / {REVIEWS.length}</span>
          </div>
        </section>
      </div>

      {/* ══════════════════════════════════════
          CONTACT
      ══════════════════════════════════════ */}
      <div className="container">
        <section id="contact" className="section">
          <div className="section__rule" />
          <p className="section__eyebrow section__eyebrow--purple">◆ Get In Touch</p>
          <h2 className="section__heading">Contact Yolanda</h2>

          <div className="contact-cols">
            {/* Left — contact links */}
            <div>
              <div className="contact-group">
                <p className="contact-group__heading">Phone &amp; Messaging</p>
                <a href="tel:+263712716414" className="c-link">
                  <span className="c-link__icon">📞</span> +263 712 716 414
                </a>
                <a href="https://wa.me/263784334087" target="_blank" rel="noreferrer" className="c-link">
                  <span className="c-link__icon">💬</span> WhatsApp: +263 784 334 087
                </a>
              </div>

              <div className="contact-group">
                <p className="contact-group__heading">Email</p>
                <a href="mailto:ykmuchineripi@gmail.com" className="c-link">
                  <span className="c-link__icon">✉️</span> ykmuchineripi@gmail.com
                </a>
              </div>

              <div className="contact-group">
                <p className="contact-group__heading">Social Media</p>
                {SOCIALS.map(({ label, href, icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="c-link">
                    <span className="c-link__icon">{icon}</span> {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right — map */}
            <div>
              <div className="map-frame">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1m3!1d1904.509079192115!2d31.348521999999992!3d-17.314672999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2szw!4v1761990546545!5m2!1sen!2szw"
                  title="Yolanda's location — Harare, Zimbabwe"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p style={{ fontSize: "0.78rem", color: "var(--c-muted)", lineHeight: 1.6 }}>
                📍 Based in <strong style={{ color: "var(--c-text)" }}>Harare, Zimbabwe</strong> — available for remote work worldwide and in-person projects locally.
              </p>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="cta-banner">
            <h3 className="cta-banner__title">
              Ready to build something{" "}
              <span className="cta-banner__grad">extraordinary?</span>
            </h3>
            <p className="cta-banner__sub">
              Available for freelance, full-time roles, and creative collaborations.
            </p>
            <div className="cta-banner__btns">
              <a href="mailto:ykmuchineripi@gmail.com" className="btn btn--primary">
                ✉ Send an Email
              </a>
              <a href="/cv-yolanda-muchineripi.pdf" download className="btn btn--ghost">
                ↓ Download CV
              </a>
            </div>
          </div>

        </section>
      </div>

      {/* ── Footer ── */}
      <footer className="footer">
        <span className="footer__copy">© 2025 Yolanda Muchineripi · Harare, Zimbabwe</span>
        <div className="footer__links">
          {SOCIALS.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="footer__link">
              {label}
            </a>
          ))}
        </div>
      </footer>

    </div>
  );
}
