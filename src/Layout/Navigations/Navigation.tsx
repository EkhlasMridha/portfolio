import { useEffect, useState } from "react";
import "./Navigation.scss";
import { NavigationItem } from "./NavigationItem";
import { NavigationProps } from "./navigations.type";

export const Navigation = (props: NavigationProps) => {
  const { className, items, ...restProps } = props;
  const combinedClassName = "header-toolbar " + (className ?? "");
  const [active, setActive] = useState<string>(items[0]?.to ?? "home");

  // Highlight the section that currently sits in the upper part of the screen
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current = items[0]?.to ?? "home";
      for (const item of items) {
        const el = item.to ? document.getElementById(item.to) : null;
        if (el && el.getBoundingClientRect().top <= line) current = item.to!;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <header className={combinedClassName} {...restProps}>
      <nav className="header-nav" aria-label="Main">
        <div className="nav-background"></div>
        <ul className="nav-container primary-textcolor">
          {items.map(({ key, ...item }) => (
            <NavigationItem key={key} {...item} active={item.to === active} />
          ))}
        </ul>
      </nav>
    </header>
  );
};
