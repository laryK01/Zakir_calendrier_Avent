import { useEffect, useRef, useState } from "react";
import "./calendar.css";

const LIGHT_COLORS = ["#ff3b3b", "#ffd23f", "#2ecc71", "#3aa0ff", "#ffffff"];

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

export default function Calendar({
  title, subtitle, brand, data,
  offset = 0,        // décale l'ordre des 6 modèles de cartes
  theme = "enag",    // "enag" (fond vert) ou "zakir" (fond rouge)
  year = 2026,
}) {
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
        <h1>{title}</h1>
        <p className="sub">{subtitle}</p>

        <div aria-live="polite">
          {/* key={sel} : l'animation du cadeau se rejoue à chaque changement de carte */}
          <div className="stage" key={sel}>
            {sel < 1 ? (
              <div className="card t0">
                <div className="in">
                  <div className="w">Bientôt</div>
                  <p className="m">La première carte s’ouvre le 1er décembre. Revenez ce jour-là.</p>
                </div>
              </div>
            ) : (
              <div className={`card t${(sel - 1 + offset) % 6}`}>
                <div className="in">
                  <div className="d">{sel} décembre</div>
                  <div className="w">{data[sel - 1][0]}</div>
                  <p className="m">{data[sel - 1][1]}</p>
                  <div className="br">{brand}</div>
                </div>
              </div>
            )}
            <div className="gift" aria-hidden="true">
              <div className="lid">🎀</div>
              <div className="bx" />
            </div>
          </div>
        </div>

        <h2 className="sec">Les cartes des jours précédents</h2>
        <div className="grid">
          {data.map((_, i) => {
            const d = i + 1, locked = d > today;
            return (
              <button
                key={d}
                className={"c" + (locked ? " lock" : "") + (d === sel ? " sel" : "")}
                aria-label={`Jour ${d}${locked ? ", verrouillé" : ""}`}
                onClick={() => !locked && setSel(d)}
              >
                {d}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
