import { useEffect, useRef } from "react";
import "./clock.scss";

export const AnalogClock = () => {
  const hour = useRef<HTMLDivElement>(null);
  const minute = useRef<HTMLDivElement>(null);
  const seconds = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    // Hands are drawn pointing at 3 o'clock at 0deg, so 12 o'clock is -90deg.
    const draw = () => {
      const now = new Date();
      const sec = now.getSeconds() + now.getMilliseconds() / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      if (hour.current && minute.current && seconds.current) {
        hour.current.style.transform = `rotate(${hr * 30 - 90}deg)`;
        minute.current.style.transform = `rotate(${min * 6 - 90}deg)`;
        seconds.current.style.transform = `rotate(${sec * 6 - 90}deg)`;
      }
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="clock" role="img" aria-label="Analog clock showing local time">
      <div className="clock-glow large-glow highlight-background"></div>
      <div className="clock-ticks" aria-hidden="true" />
      <div className="hand hour primary-background" ref={hour}></div>
      <div className="hand minute primary-background" ref={minute}></div>
      <div className="hand seconds highlight-background" ref={seconds}></div>
      <div className="clock-center primary-background"></div>
    </div>
  );
};
