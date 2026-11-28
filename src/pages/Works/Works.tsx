import { useCallback, useEffect, useRef, useState } from "react";
import "./Works.scss";

type Project = {
  title: string;
  kind: string;
  description: string;
  thumbnail: string;
  url: string;
  stack: string;
};

const projects: Project[] = [
  {
    title: "UNO No Mercy",
    kind: "Multiplayer browser game",
    description:
      "The 168-card No Mercy deck, played live in the browser. Stack draws up to +10, swap hands with a 7, and get knocked out at 25 cards. Join a global match, or invite friends and fill empty seats with bots.",
    thumbnail: "/thumbs/nomercy.jpg",
    url: "https://nomercy.shimoolz.com",
    stack: "Real-time game server, responsive web client",
  },
  {
    title: "Card 29",
    kind: "Online card game",
    description:
      "A browser version of 29, the trick-taking card game, made for quick rounds with friends.",
    thumbnail: "/thumbs/card29.svg",
    url: "https://card29.shimoolz.com",
    stack: "Browser game",
  },
  {
    title: "Kaino Print 3D",
    kind: "Brand website",
    description:
      "The website for a 3D printing studio in Bangladesh. It shows the product range, explains custom modeling and printing services, and makes it easy to ask for a quote.",
    thumbnail: "/thumbs/kainoprint3d.jpg",
    url: "https://kainoprint3d.shimoolz.com",
    stack: "Branding, responsive website",
  },
];

const host = (url: string) => new URL(url).host;

export const Works = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 0.9999);
    setActive(Math.floor(progress * projects.length));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const top =
      el.getBoundingClientRect().top +
      window.scrollY +
      ((i + 0.5) / projects.length) * scrollable;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      <div className="myworks-header-container">
        <h2 className="uppercase secondary-textcolor">My works</h2>
        <div className="header-description">
          Selected projects, live on the web
        </div>
      </div>
      <section
        className="primary-textcolor primary-background workpage-container"
        id="works"
      >
        <div
          className="works-track"
          ref={trackRef}
          style={{ height: `${projects.length * 100}vh` }}
        >
          <div className="works-stage">
            <div className="workpage-content padding-side-20">
              {projects.map((p, i) => (
                <article
                  className={`project${i === active ? " is-active" : ""}${
                    i < active ? " is-past" : ""
                  }`}
                  key={p.title}
                  aria-hidden={i !== active}
                >
                  <a
                    className="project-frame"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={i === active ? 0 : -1}
                    aria-label={`Open ${p.title} at ${host(p.url)}`}
                  >
                    <div className="frame-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>{host(p.url)}</span>
                    </div>
                    <div className="frame-screen">
                      <img src={p.thumbnail} alt={`${p.title} homepage`} />
                    </div>
                  </a>

                  <div className="project-info">
                    <p className="project-kind">{p.kind}</p>
                    <h3 className="project-title">{p.title}</h3>
                    <p className="project-desc">{p.description}</p>
                    <p className="project-stack">{p.stack}</p>
                    <a
                      className="project-link"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={i === active ? 0 : -1}
                    >
                      Visit {host(p.url)}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="works-progress" role="tablist" aria-label="Projects">
              {projects.map((p, i) => (
                <button
                  key={p.title}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={p.title}
                  className={i === active ? "is-active" : ""}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
