import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp, FaReact, FaNodeJs, FaAngular, FaArrowDown, FaFileArrowDown } from "react-icons/fa6";
import { PROFILE } from "../data.js";

function useTyping(words) {
  const [text, setText] = useState("");
  const state = useRef({ ri: 0, ci: 0, deleting: false });
  useEffect(() => {
    let timer;
    const tick = () => {
      const s = state.current;
      const word = words[s.ri];
      setText(word.substring(0, s.ci));
      let delay = 85;
      if (!s.deleting && s.ci < word.length) s.ci++;
      else if (!s.deleting && s.ci === word.length) { s.deleting = true; delay = 1500; }
      else if (s.deleting && s.ci > 0) { s.ci--; delay = 40; }
      else { s.deleting = false; s.ri = (s.ri + 1) % words.length; delay = 300; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTyping(PROFILE.roles);
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text reveal">
          <p className="hi">👋 Hello, I'm</p>
          <h1>{PROFILE.name}</h1>
          <div className="role">
            <span>{typed}</span>
            <span className="type-cursor">|</span>
          </div>
          <p className="lead">
            Self-motivated full-stack developer with a strong foundation in JavaScript and a passion for
            building clean, performant web applications. I work across React, Angular, Node.js, Express and
            MongoDB to turn ideas into polished digital experiences.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary"><FaArrowDown /> View My Work</a>
            <a href={PROFILE.resume} download className="btn btn-ghost"><FaFileArrowDown /> Download CV</a>
          </div>
          <div className="socials">
            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>

        <div className="hero-photo reveal">
          <div className="photo-ring">
            <img src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} />
            <span className="float-badge one"><FaReact /> React</span>
            <span className="float-badge two"><FaNodeJs /> Node.js</span>
            <span className="float-badge three"><FaAngular /> Angular</span>
          </div>
        </div>
      </div>
    </section>
  );
}
