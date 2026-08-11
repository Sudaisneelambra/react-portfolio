import { FaPenRuler, FaLayerGroup, FaCode, FaWandMagicSparkles } from "react-icons/fa6";
import { SERVICES } from "../data.js";

const SERVICE_ICONS = {
  design: <FaPenRuler />,
  app: <FaLayerGroup />,
  code: <FaCode />,
  uiux: <FaWandMagicSparkles />,
};

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">What I Do</span>
          <h2>
            Services I <span className="gradient-text">Offer</span>
          </h2>
          <p>Delivering innovative solutions with creativity, technology and attention to detail.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="service reveal" key={s.title}>
              <div className="ic">{SERVICE_ICONS[s.icon]}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
