import { ReactNode } from "react";

import { BottomTabBar } from "@/components";

import * as styles from "./layout.css";

interface TabLayoutProps {
  children: ReactNode;
}

const TabLayout = ({ children }: TabLayoutProps) => {
  return (
    <>
      {children}
      <div className={styles.tabBarSpacer} />
      <BottomTabBar />
    </>
  );
};

export default TabLayout;
