"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components";
import NicknameField from "@/features/user/components/nickname-field/NicknameField";
import { nicknameSchema } from "@/features/user/schemas/nickname";

import * as styles from "./SignupNicknameForm.css";

const SignupNicknameForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(nicknameSchema),
    mode: "onTouched",
  });
  const nickname = useWatch({ control, name: "nickname" });

  const onSubmit = async () => {
    // TODO: 가입 API 호출
    // 중복이면: setError("nickname", { type: "server", message: NICKNAME_DUPLICATE_MESSAGE });
    router.replace("/onboarding/complete");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <NicknameField
        registration={register("nickname")}
        error={nickname ? errors.nickname : undefined} // 비어 있으면 에러 메시지 숨김
      />

      <Button type="submit" className={styles.submit} disabled={!isValid}>
        가입 완료
      </Button>
    </form>
  );
};

export default SignupNicknameForm;
