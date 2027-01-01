import { FieldError, UseFormRegisterReturn } from "react-hook-form";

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
        placeholder="2~10자의 한글, 영문, 숫자만 사용할 수 있어요"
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
