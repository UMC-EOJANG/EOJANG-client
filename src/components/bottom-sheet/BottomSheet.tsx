"use client";

import { ReactNode } from "react";
import { Drawer } from "vaul";

import * as styles from "./BottomSheet.css";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string; // 화면에는 안 보이고 스크린 리더용 제목
  children: ReactNode;
}

const BottomSheet = ({ open, onClose, title, children }: BottomSheetProps) => {
  return (
    <Drawer.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className={styles.overlay} />
        <Drawer.Content
          className={styles.container}
          aria-describedby={undefined}
        >
          <Drawer.Title className={styles.srOnly}>{title}</Drawer.Title>
          <div className={styles.handle} />
          <div className={styles.content}>{children}</div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default BottomSheet;
