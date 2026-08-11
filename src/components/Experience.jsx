import { FaBriefcase, FaGraduationCap } from "react-icons/fa6";
import { EXPERIENCE, EDUCATION } from "../data.js";

export default function Experience() {
  return (
    <section id="experience" className="section-pad" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Résumé</span>
          <h2>
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p>My professional journey and academic background so far.</p>
        </div>

        <div className="journey-grid">
          {/* Experience */}
          <div className="journey-col reveal">
            <h3 className="journey-title">
              <FaBriefcase /> Experience
            </h3>
            <div className="timeline">
              {EXPERIENCE.map((e) => (
                <div className="tl-item" key={e.company}>
                  <div className="tl-dot" />
                  <span className="tl-period">{e.period}</span>
                  <h4>{e.role}</h4>
                  <span className="tl-org">
                    {e.company}
                    {e.location ? ` · ${e.location}` : ""}
                  </span>
                  <p>{e.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="journey-col reveal">
            <h3 className="journey-title">
              <FaGraduationCap /> Education
            </h3>
            <div className="timeline">
              {EDUCATION.map((ed) => (
                <div className="tl-item" key={ed.degree}>
                  <div className="tl-dot" />
                  <span className="tl-period">{ed.period}</span>
                  <h4>{ed.degree}</h4>
                  {ed.org && <span className="tl-org">{ed.org}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
