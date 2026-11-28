import type { MouseEvent } from "react";
import { ShimoolzIcon, ShimulMridhaIcon } from "../../icons/svg.custom";
import { AnalogClock } from "../../shared/AnalogClock";
import { DotField } from "../../shared/DotField";
import "./Landing.scss";

/** Ripple from the click point, then flash the section being scrolled to. */
const handleActionClick = (e: MouseEvent<HTMLAnchorElement>) => {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const ripple = document.createElement("span");
  ripple.className = "landing-btn-ripple";
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
  btn.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());

  const target = document.querySelector(btn.getAttribute("href") || "");
  if (target) {
    target.classList.remove("section-flash");
    void (target as HTMLElement).offsetWidth; // restart animation
    target.classList.add("section-flash");
    setTimeout(() => target.classList.remove("section-flash"), 1600);
  }
};

export const Landing = (props: any) => {
  // const allTexts: string[] = ["Web Developer", "UI/UX Designer"];
  // const [index, setIndex] = useState<number>(0);
  // // let count = 0;
  // var suffleWorkType = (containerId: string) => {
  //   let workType = document.getElementsByClassName(
  //     containerId
  //   ) as HTMLCollectionOf<HTMLElement>;
  //   for (let i = 0; i < workType?.length; ++i) {
  //     workType[i].style.display = "none";
  //   }
  //   workType[index].style.display = "block";
  // };

  // useEffect(() => {
  //   suffleWorkType("work-type");
  // }, []);

  // useEffect(() => {
  //   setTimeout(() => {
  //     suffleWorkType("work-type");
  //     setIndex((pre) => {
  //       let newIndex = pre + 1 > allTexts.length - 1 ? 0 : pre + 1;
  //       return newIndex;
  //     });
  //   }, 3000);
  // }, [index]);

  return (
    <section
      key={"landing"}
      id="home"
      className="landing-page primary-background primary-textcolor top-0 h-screen"
    >
      <DotField />
      <div className="landing-content content-container padding-side-20">
        <div className="left-content primary-color" key={"lefcontent"}>
          <h1 className="greeting text-white">
            <span>Let’s bring your</span>
            <span>unique idea into reality</span>
          </h1>
          <div
            className="text-container-line"
            style={{ position: "relative" }}
            aria-describedby="heading"
          >
            <div className="text-container-shape designation-container">
              <span className="designation">Software engineer</span>
            </div>
            <div className="animation-block"></div>
            <h1
              className="text-white shimul_mridha"
              aria-label="Shimul mridha"
              aria-describedby="Ekhlas mridha"
            >
              Shimul mridha
            </h1>
          </div>
          <div className="landing-actions">
            <a className="landing-btn landing-btn-primary" href="#works" onClick={handleActionClick}>
              View my work
            </a>
            <a className="landing-btn landing-btn-ghost" href="#contact" onClick={handleActionClick}>
              Get in touch
            </a>
          </div>
        </div>
        <div className="graphics-container justify-center" key={"graphics"}>
          <div className="avatar-stage">
            <div className="avatar-ring" />
            <div className="avatar-disc-white" />
            <div className="avatar-disc-accent highlight-background" />

            <img
              src="./assets/images/my_avatar.png"
              className="avatar-image"
              alt="shimul_mridha_ekhlas_mridha"
            />

            <div
              className="highlight-background line-elements position1"
              id="pos1_animate"
            />
            <div
              className="white-background line-elements position2"
              id="pos2_animate"
            />
            <div
              className="white-background line-elements position3"
              id="pos3_animate"
            />

            <div className="shimoolz-sign">
              <ShimoolzIcon className="primary-color" style={{ height: 53 }} />
            </div>
          </div>
          <AnalogClock />
        </div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
};
