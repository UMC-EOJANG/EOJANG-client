import { FieldError, UseFormRegisterReturn } from "react-hook-form";

import { NICKNAME_FORMAT_MESSAGE } from "@/features/user/schemas/nickname";

import * as styles from "./NicknameField.css";

interface NicknameFieldProps {
  registration: UseFormRegisterReturn;
  error?: FieldError;
}

const NicknameField = ({ registration, error }: NicknameFieldProps) => {
  return (
    <div className={styles.field}>
      <input
        id="nickname"
        type="text"
        className={styles.input}
        placeholder={NICKNAME_FORMAT_MESSAGE}
        aria-label="닉네임"
        aria-required="true"
        aria-invalid={!!error}
        {...registration}
      />
      {error && (
        <p className={styles.error} role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default NicknameField;
