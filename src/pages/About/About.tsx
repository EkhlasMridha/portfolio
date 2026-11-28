import "./About.scss";

export const About = (props: any) => {
  return (
    <section
      key={"about"}
      className="about-container secondary-background flx-col secondary-textcolor min-h-screen section-container"
      id="about"
    >
      <div className="about-content content-container padding-side-20">
        <h2 className="cursor-text about-header">ABOUT</h2>
        <div className="about-description">
          <p>
            I’m a Software Engineer with over 5 years of professional
            experience, specializing in frontend development and full-stack
            application engineering. My core expertise includes React, Next.js,
            TypeScript, and ASP.NET Core, with a strong focus on scalable
            architecture, performance optimization, and maintainable code.
          </p>
          <p>
            Beyond development, I have led frontend teams, mentored junior
            developers, run code reviews, and worked with cross-functional
            teams. I enjoy solving complex engineering problems, exploring
            emerging technologies, and building reliable, user-centric
            software.
          </p>
          <ul className="about-focus">
            <li>
              <strong>Core stack</strong>
              <span>React, Next.js, TypeScript, ASP.NET Core</span>
            </li>
            <li>
              <strong>Leadership</strong>
              <span>
                Leading frontend teams, mentoring and reviewing code
              </span>
            </li>
            <li>
              <strong>Also exploring</strong>
              <span>
                System design, DevOps, automation and 3D simulation software
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
