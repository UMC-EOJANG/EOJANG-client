import { Header } from "@/components";
import { SignupNicknameForm } from "@/features/auth/components";

import * as styles from "./page.css";

const ProfilePage = () => {
  return (
    <>
      <Header title="프로필 설정" showBack />
      <main className={styles.container}>
        <h1 className={styles.title}>
          어장에서 사용할
          <br /> 닉네임을 정해 주세요!
        </h1>

        {/* 닉네임 입력, 검증, 가입 완료 */}
        <SignupNicknameForm />
      </main>
    </>
  );
};

export default ProfilePage;
