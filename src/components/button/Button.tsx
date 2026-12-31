import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import * as styles from "./Button.css";

interface BaseProps {
  variant?: "primary" | "secondary" | "red";
  size?: "large" | "medium";
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const Button = ({ variant, size, className, ...props }: ButtonProps) => {
  const base = styles.button({ variant, size });
  const merged = className ? `${base} ${className}` : base; // 넘겨받은 className은 덮어쓰지 않고 합침

  if (props.href !== undefined) {
    return <Link className={merged} {...props} />;
  }
  return <button type="button" className={merged} {...props} />;
};

export default Button;
