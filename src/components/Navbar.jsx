import { useEffect, useState } from "react";
import { FaBars, FaXmark, FaDownload } from "react-icons/fa6";
import { PROFILE } from "../data.js";

const LINKS = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["services", "Services"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll spy
  useEffect(() => {
    const sections = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={scrolled ? "scrolled" : ""}>
        <div className="container nav">
          <a href="#home" className="brand">
            SUDAIS <span>N</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={`link${active === id ? " active" : ""}`}>
                {label}
              </a>
            ))}
            <a href={PROFILE.resume} download className="btn btn-primary nav-cta">
              <FaDownload /> Resume
            </a>
          </nav>
          <button className="hamburger" aria-label="Open menu" onClick={() => setOpen(true)}>
            <FaBars />
          </button>
        </div>
      </header>

      <div className={`overlay${open ? " show" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`mobile-menu${open ? " open" : ""}`} aria-label="Mobile navigation">
        <button className="menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          <FaXmark />
        </button>
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href={PROFILE.resume} download className="btn btn-primary" onClick={() => setOpen(false)}>
          <FaDownload /> Download Resume
        </a>
      </aside>
    </>
  );
}
