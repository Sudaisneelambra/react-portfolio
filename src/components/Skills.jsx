import { useEffect, useRef } from "react";
import { FaPalette, FaServer, FaScrewdriverWrench } from "react-icons/fa6";
import { SKILLS } from "../data.js";

const GROUP_ICONS = {
  palette: <FaPalette />,
  server: <FaServer />,
  tools: <FaScrewdriverWrench />,
};

function Bar({ name, value }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.style.width = value + "%";
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return (
    <div className="bar">
      <div className="top">
        <span>{name}</span>
        <span>{value}%</span>
      </div>
      <div className="track">
        <div className="fill" ref={ref} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Skills</span>
          <h2>
            What I <span className="gradient-text">Work With</span>
          </h2>
          <p>A blend of creativity and technical expertise across the full web stack.</p>
        </div>
        <div className="skills-grid">
          {SKILLS.map((group) => (
            <div className="skill-card reveal" key={group.group}>
              <h3>
                {GROUP_ICONS[group.icon]} {group.group}
              </h3>
              {group.items.map((s) => (
                <Bar key={s.name} name={s.name} value={s.value} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
