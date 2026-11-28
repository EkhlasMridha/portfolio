import { NavigationItemProps } from "./navigations.type";

export const NavigationItem = (props: NavigationItemProps) => {
  const { label, to, active, className, ...restProps } = props;
  return (
    <li className={(className ?? "") + (active ? " is-active" : "")} {...restProps}>
      <a
        className="nav-item cursor-pointer"
        href={to === "home" ? "/#" : `/#${to ?? ""}`}
        aria-current={active ? "location" : undefined}
      >
        {label}
      </a>
    </li>
  );
};
