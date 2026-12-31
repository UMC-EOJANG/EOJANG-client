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

const Button = ({ variant, size, ...props }: ButtonProps) => {
  const className = styles.button({ variant, size });

  if (props.href !== undefined) {
    return <Link className={className} {...props} />;
  }
  return <button type="button" className={className} {...props} />;
};

export default Button;
