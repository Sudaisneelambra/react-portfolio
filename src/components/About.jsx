import { FaFutbol, FaPlane, FaFilm, FaMusic } from "react-icons/fa6";
import { PROFILE, INTERESTS } from "../data.js";

const INTEREST_ICONS = {
  football: <FaFutbol />,
  travel: <FaPlane />,
  movie: <FaFilm />,
  music: <FaMusic />,
};

export default function About() {
  return (
    <section id="about" className="about section-pad">
      <div className="container about-grid">
        <div className="about-img reveal">
          <img src={PROFILE.photo} alt={PROFILE.name} />
        </div>
        <div className="reveal">
          <span className="eyebrow">My Intro</span>
          <h2>
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="bio">
            I'm a self-motivated and adaptable software developer who thrives in both independent and
            collaborative environments, consistently delivering high-quality results on tight deadlines. I
            love learning new technologies — React, Angular, Node.js, Express.js, Next.js, MS SQL Server and
            MongoDB — and applying them to build innovative web applications that solve real problems.
          </p>
          <ul className="about-info">
            <li><b>Name:</b> <span>{PROFILE.name}</span></li>
            <li><b>DOB:</b> <span>{PROFILE.dob}</span></li>
            <li><b>Email:</b> <span>{PROFILE.email}</span></li>
            <li><b>Phone:</b> <span>{PROFILE.phone}</span></li>
            <li><b>Location:</b> <span>Dammam, Saudi Arabia</span></li>
            <li><b>Freelance:</b> <span>Available</span></li>
          </ul>
          <div className="chips">
            {INTERESTS.map((i) => (
              <span className="chip" key={i.label}>
                {INTEREST_ICONS[i.icon]} {i.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
