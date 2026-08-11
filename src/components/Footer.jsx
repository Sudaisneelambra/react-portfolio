import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { PROFILE } from "../data.js";

export default function Footer() {
  return (
    <footer>
      <div className="container foot">
        <a href="#home" className="brand">
          SUDAIS <span>N</span>
        </a>
        <p>© {new Date().getFullYear()} {PROFILE.name} — Full-Stack Web Developer. All rights reserved.</p>
        <div className="socials">
          <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
        </div>
      </div>
    </footer>
  );
}
