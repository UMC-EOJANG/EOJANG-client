import { Header } from "@/components";
import { TermsAgreement } from "@/features/auth/components";

import * as styles from "./page.css";

const TermsPage = () => {
  return (
    <>
      <Header title="약관 동의" showBack />
      <main className={styles.container}>
        <h1 className={styles.title}>
          어장관리 이용을 위해
          <br /> 약관에 동의해 주세요.
        </h1>

        {/* 체크 상태, 다음 버튼, 이동 */}
        <TermsAgreement />
      </main>
    </>
  );
};

export default TermsPage;
