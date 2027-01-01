import Link from "next/link";

import { GoogleIcon, KakaoIcon } from "@/assets/images";

import * as styles from "./SocialLoginButton.css";

type Provider = "kakao" | "google";

const PROVIDERS = {
  kakao: { name: "카카오", Icon: KakaoIcon },
  google: { name: "Google", Icon: GoogleIcon },
} as const;

type Props = {
  provider: Provider;
};

const SocialLoginButton = ({ provider }: Props) => {
  const { name, Icon } = PROVIDERS[provider];

  return (
    // TODO: 소셜 로그인 API 연동 후 로그인 성공 시 이동으로 교체
    <Link href="/onboarding/terms" className={styles.button[provider]}>
      <Icon aria-hidden="true" />
      <span className={styles.label}>
        <strong>{name}</strong>로 시작하기
      </span>
    </Link>
  );
};

export default SocialLoginButton;
