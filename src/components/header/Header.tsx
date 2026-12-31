"use client";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

import { LeftIcon } from "@/assets/icons";

import * as styles from "./Header.css";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  rightAction?: ReactNode;
}

const Header = ({ title, showBack, rightAction }: HeaderProps) => {
  const router = useRouter();

  return (
    <header className={styles.container}>
      {showBack && (
        <button
          type="button"
          className={styles.backButton}
          aria-label="뒤로가기"
          onClick={() => router.back()}
        >
          <LeftIcon />
        </button>
      )}
      <h1 className={styles.title}>{title}</h1>
      {rightAction && <div className={styles.rightAction}>{rightAction}</div>}
    </header>
  );
};

export default Header;
