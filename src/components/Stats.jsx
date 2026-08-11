import { useEffect, useRef, useState } from "react";
import { STATS } from "../data.js";

function Counter({ target, suffix }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done.current) {
            done.current = true;
            const dur = 1400;
            let start = null;
            const step = (ts) => {
              if (!start) start = ts;
              const p = Math.min((ts - start) / dur, 1);
              setVal(Math.floor(p * target));
              if (p < 1) requestAnimationFrame(step);
              else setVal(target);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return (
    <div className="num gradient-text" ref={ref}>
      {val}
      {suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="stats-wrap reveal">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <Counter target={s.target} suffix={s.suffix} />
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
