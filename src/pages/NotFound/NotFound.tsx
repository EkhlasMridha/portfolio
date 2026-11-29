import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DotField } from "../../shared/DotField";
import "./NotFound.scss";

const QUIPS = [
  "This page wandered off. I'm helping it look.",
  "Nothing here but a few thousand dots.",
  "Even the best routes have dead ends.",
  "Ouch. Easy on the eye.",
  "Still here? The home page is much nicer.",
  "I've checked. It really isn't here.",
];

const MAX_PUPIL = 26; // how far the pupil can travel inside the eye (px)

const NotFound = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const stageRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<HTMLButtonElement>(null);
  const pupilRef = useRef<HTMLSpanElement>(null);
  const [quip, setQuip] = useState(0);
  const [blink, setBlink] = useState(false);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "404 | Page not found";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Pupil follows the cursor; the whole "404" tilts a little toward it.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const eye = eyeRef.current;
        const pupil = pupilRef.current;
        const stage = stageRef.current;
        if (!eye || !pupil || !stage) return;

        const r = eye.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(MAX_PUPIL, dist / 8);
        pupil.style.transform = `translate(${(dx / dist) * reach}px, ${
          (dy / dist) * reach
        }px)`;

        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        stage.style.transform = `perspective(900px) rotateY(${
          nx * 10
        }deg) rotateX(${-ny * 8}deg)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Keyboard shortcuts: H = home, B = back
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "h") navigate("/");
      if (e.key.toLowerCase() === "b") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  const poke = () => {
    setBlink(true);
    setClicks((c) => c + 1);
    setQuip((q) => (q + 1) % QUIPS.length);
    window.setTimeout(() => setBlink(false), 220);
  };

  return (
    <section className="not-found primary-background">
      <DotField />

      <div className="nf-content">
        <p className="nf-request" aria-hidden="true">
          <span className="nf-method">GET</span> {pathname}{" "}
          <span className="nf-arrow">→</span>{" "}
          <span className="nf-status">404</span>
        </p>

        <div className="nf-stage" ref={stageRef}>
          <h1 className="nf-code" aria-label="404, page not found">
            <span className="nf-digit" aria-hidden="true">
              4
            </span>
            <button
              type="button"
              className={`nf-eye${blink ? " is-blinking" : ""}`}
              onClick={poke}
              aria-label="Poke the eye"
              ref={eyeRef}
            >
              <span className="nf-pupil" ref={pupilRef}>
                <span className="nf-glint" />
              </span>
              <span className="nf-lid" />
            </button>
            <span className="nf-digit" aria-hidden="true">
              4
            </span>
          </h1>
        </div>

        <h2 className="nf-title">Page not found</h2>
        <p className="nf-quip" aria-live="polite" key={quip}>
          {QUIPS[quip]}
        </p>
        {clicks >= 5 && (
          <p className="nf-secret">
            {clicks} pokes. That's a lot of attention for a missing page.
          </p>
        )}

        <div className="nf-actions">
          <Link to="/" className="nf-btn nf-btn-primary">
            Take me home <kbd>H</kbd>
          </Link>
          <button
            type="button"
            className="nf-btn nf-btn-ghost"
            onClick={() => navigate(-1)}
          >
            Go back <kbd>B</kbd>
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
