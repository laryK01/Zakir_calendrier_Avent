import { useEffect, useRef, useState } from "react";
import "./calendar.css";

const LIGHT_COLORS = ["#0b3d70", "#5da5df", "#b9d8f3", "#3a78b8", "#ffffff"];

// Jour du calendrier débloqué aujourd'hui (0 = avant décembre, 31 = après)
function getToday(year) {
  const n = new Date();
  if (n.getFullYear() > year) return 31;
  if (n.getFullYear() === year && n.getMonth() === 11) return n.getDate();
  return 0;
}

// Test : ajouter #apercu ou #j12 à l'adresse pour tout débloquer / voir un jour précis
function readPreview() {
  const hash = window.location.hash;
  const m = /^#j(\d+)$/.exec(hash);
  if (m) return { today: 31, sel: Math.min(31, Math.max(1, +m[1])) };
  if (hash === "#apercu") return { today: 31, sel: null };
  return null;
}

function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext("2d");
    let W, H, raf;
    const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const flakes = Array.from({ length: 80 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2.6 + 0.8, s: Math.random() * 0.9 + 0.4, p: Math.random() * 6,
    }));
    const tick = () => {
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = "rgba(255,255,255,.85)";
      flakes.forEach((o) => {
        o.y += o.s; o.p += 0.01; o.x += Math.sin(o.p) * 0.4;
        if (o.y > H) { o.y = -5; o.x = Math.random() * W; }
        cx.beginPath(); cx.arc(o.x, o.y, o.r, 0, 7); cx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);
  return <canvas id="snow" ref={ref} aria-hidden="true" />;
}

export default function Calendar({ title, subtitle, brand, logo, data, offset = 0, theme = "zakir", year = 2026 }) {
  const preview = readPreview();
  const today = preview ? preview.today : getToday(year);
  const [sel, setSel] = useState(preview?.sel ?? today);

  return (
    <div className={`cal ${theme}`}>
      <Snow />
      <div className="lights" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ "--i": i, "--c": LIGHT_COLORS[i % 5] }} />
        ))}
      </div>
      <main>
        <header className="cal-header">
          {logo && <img className="logo" src={logo} alt="Logo Zakir" />}
          <div className="heading">
            {title && <h1>{title}</h1>}
            {subtitle && <p className="sub">{subtitle}</p>}
          </div>
        </header>

        <div className="calendar-layout">
          <section className="day-panel" aria-live="polite">
            {/* key={sel} : les portes se rouvrent à chaque changement de carte */}
            <div className="stage" key={sel}>
              {sel < 1 ? (
                <div className="card t0">
                  <div className="w">Bientôt</div>
                  <p className="m">La première carte s’ouvre le 1er décembre. Revenez ce jour-là.</p>
                </div>
              ) : (
                <div className={`card t${(sel - 1 + offset) % 6}`}>
                  <div className="d">{sel} décembre</div>
                  <div className="w">{data[sel - 1][0]}</div>
                  <p className="m">{data[sel - 1][1]}</p>
                  {brand && <div className="br">{brand}</div>}
                </div>
              )}
              <div className="doors" aria-hidden="true">
                <div className="dl" />
                <div className="dr" />
              </div>
            </div>
          </section>

          <section className="wreath-panel" aria-labelledby="wreath-title">
            <h2 className="sec" id="wreath-title">La couronne des jours</h2>
            <div className="wreath">
              <div className="ring" aria-hidden="true" />
              <div className="mid" aria-hidden="true">
                <small>Décembre</small>
                <b>{sel || "·"}</b>
              </div>
              {data.map((_, i) => {
                const d = i + 1, locked = d > today;
                return (
                  <button
                    key={d}
                    className={"dd" + (locked ? " lock" : "") + (d === sel ? " sel" : "") + (d === today ? " tod" : "")}
                    style={{ "--a": `${(i * 360) / 31 - 90}deg` }}
                    aria-label={`Jour ${d}${locked ? ", verrouillé" : ""}`}
                    onClick={() => !locked && setSel(d)}
                  >
                    {d}
                  </button>
                );
              })}
              <div className="bow" aria-hidden="true">✦</div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
