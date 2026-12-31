"use client";

import { Dialog } from "radix-ui";
import { ReactNode } from "react";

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
}: ModalProps) => {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.container}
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
              >
                {secondaryText}
              </Button>
            )}
            <Button
              variant={danger ? "red" : "primary"}
              size="medium"
              onClick={onPrimary ?? onClose}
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
