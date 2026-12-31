"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BookFilledIcon,
  BookIcon,
  CommunityFilledIcon,
  CommunityIcon,
  FishingFilledIcon,
  FishingIcon,
  HomeFilledIcon,
  HomeIcon,
  MyFilledIcon,
  MyIcon,
} from "@/assets/icons";

import * as styles from "./BottomTabBar.css";

const TABS = [
  { label: "홈", href: "/", Icon: HomeIcon, ActiveIcon: HomeFilledIcon },
  {
    label: "도감",
    href: "/collection",
    Icon: BookIcon,
    ActiveIcon: BookFilledIcon,
  },
  {
    label: "출조",
    href: "/trip",
    Icon: FishingIcon,
    ActiveIcon: FishingFilledIcon,
  },
  {
    label: "커뮤니티",
    href: "/community",
    Icon: CommunityIcon,
    ActiveIcon: CommunityFilledIcon,
  },
  { label: "마이", href: "/my", Icon: MyIcon, ActiveIcon: MyFilledIcon },
] as const;

const BottomTabBar = () => {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className={styles.container} aria-label="하단 메뉴">
      {TABS.map(({ label, href, Icon, ActiveIcon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            className={styles.tab({ active })}
            aria-current={active ? "page" : undefined}
          >
            {active ? <ActiveIcon /> : <Icon />}
            <span className={styles.label}>{label}</span>
            {/* TODO: 출조 중 상태 연동 (출조 탭: 초록색 + "출조 중" 라벨) */}
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomTabBar;
