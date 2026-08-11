import { FaArrowUpRightFromSquare, FaGithub, FaLock } from "react-icons/fa6";
import { PROJECTS, PROFILE } from "../data.js";

export default function Projects() {
  return (
    <section id="projects" className="section-pad" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Portfolio</span>
          <h2>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p>
            A selection of live projects that reflect my journey as a full-stack developer — from freelance
            client work to data-driven dashboards.
          </p>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <article className={`project reveal${p.private ? " is-private" : ""}`} key={p.title + p.text.slice(0, 8)}>
              <div className="thumb">
                <img src={p.image} alt={p.title} loading="lazy" />
                {p.private && (
                  <span className="private-badge">
                    <FaLock /> Private
                  </span>
                )}
              </div>
              <div className="body">
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <h3>{p.title}</h3>
                {p.company && <span className="company">{p.company}</span>}
                <p>{p.text}</p>
                {p.private ? (
                  <span className="visit locked">
                    <FaLock /> Private — under NDA
                  </span>
                ) : (
                  <a className="visit" href={p.link} target="_blank" rel="noopener noreferrer">
                    Visit Live <FaArrowUpRightFromSquare />
                  </a>
                )}
              </div>
            </article>
          ))}

          <article className="project cta reveal">
            <div className="body">
              <div className="ic">
                <FaGithub />
              </div>
              <h3>More on GitHub</h3>
              <p>Explore more of my code, experiments and work-in-progress projects.</p>
              <a className="visit" href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                View GitHub <FaArrowUpRightFromSquare />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
