"use client";

import { Dialog } from "radix-ui";
import { ReactNode, useRef } from "react";

import Button from "../button/Button";
import * as styles from "./Modal.css";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  buttons?: "single" | "double"; // single: 오른쪽 버튼만 / double: 버튼 2개
  danger?: boolean; // 오른쪽 버튼을 빨간색으로
  title: string;
  description?: string;
  media?: ReactNode;
  children?: ReactNode;
  primaryText?: string; // 오른쪽 버튼 (primary)
  secondaryText?: string; // 왼쪽 버튼 (secondary)
  onPrimary?: () => void; // 오른쪽 버튼 동작. 없으면 onClose
  onSecondary?: () => void; // 왼쪽 버튼 동작. 없으면 onClose
  primaryDisabled?: boolean; // 오른쪽 버튼 비활성화 (중복 요청 방지)
  secondaryDisabled?: boolean; // 왼쪽 버튼 비활성화
}

const Modal = ({
  open,
  onClose,
  buttons = "double",
  danger,
  title,
  description,
  media,
  children,
  primaryText = "확인",
  secondaryText = "취소",
  onPrimary,
  onSecondary,
  primaryDisabled,
  secondaryDisabled,
}: ModalProps) => {
  const opener = useRef<HTMLElement | null>(null); // 모달을 연 요소

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.container}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement as HTMLElement; // 포커스가 이동하기 전에 저장
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (opener.current?.isConnected) opener.current.focus(); // Trigger가 없어서 직접 복원
          }}
          {...(description ? {} : { "aria-describedby": undefined })}
        >
          {media && <div className={styles.media}>{media}</div>}
          <Dialog.Title className={styles.title}>{title}</Dialog.Title>
          {description && (
            <Dialog.Description className={styles.description}>
              {description}
            </Dialog.Description>
          )}
          {children && <div className={styles.content}>{children}</div>}
          <div className={styles.actions}>
            {buttons === "double" && (
              <Button
                variant="secondary"
                size="medium"
                onClick={onSecondary ?? onClose}
                disabled={secondaryDisabled}
              >
                {secondaryText}
              </Button>
            )}
            <Button
              variant={danger ? "red" : "primary"}
              size="medium"
              onClick={onPrimary ?? onClose}
              disabled={primaryDisabled}
            >
              {primaryText}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default Modal;
