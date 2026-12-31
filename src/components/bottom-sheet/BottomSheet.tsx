"use client";

import { ReactNode, useRef } from "react";
import { Drawer } from "vaul";

import * as styles from "./BottomSheet.css";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string; // 화면에는 안 보이고 스크린 리더용 제목
  children: ReactNode;
}

const BottomSheet = ({ open, onClose, title, children }: BottomSheetProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null); // 시트를 연 요소

  return (
    <Drawer.Root
      open={open}
      onOpenChange={(next) => !next && onClose()}
      autoFocus // vaul 기본값 false면 열 때 포커스 이동이 취소됨
    >
      <Drawer.Portal>
        <Drawer.Overlay className={styles.overlay} />
        <Drawer.Content
          ref={contentRef}
          className={styles.container}
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault(); // 첫 입력란 대신 시트 컨테이너에 포커스 (모바일 키보드 자동 노출 방지)
            opener.current = document.activeElement as HTMLElement; // 이동하기 전에 저장
            contentRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (opener.current?.isConnected) opener.current.focus(); // Trigger가 없어서 직접 복원
          }}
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
