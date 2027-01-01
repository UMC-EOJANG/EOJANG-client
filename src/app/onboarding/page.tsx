import { LogoVerticalIcon } from "@/assets/images";
import { SocialLoginButton } from "@/features/auth/components";

import * as styles from "./page.css";

const OnboardingPage = () => {
  return (
    <main className={styles.container}>
      <h1 className={styles.logo}>
        <LogoVerticalIcon role="img" aria-label="어장관리 로고" />
      </h1>
      <p className={styles.tagline}>잡은 물고기로 채우는 나만의 어장</p>

      <div className={styles.buttons}>
        <SocialLoginButton provider="kakao" />
        <SocialLoginButton provider="google" />
      </div>
    </main>
  );
};

export default OnboardingPage;
