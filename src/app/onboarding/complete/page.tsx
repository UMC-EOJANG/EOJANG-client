import Image from "next/image";
import Link from "next/link";

import { catSuccessImage } from "@/assets/images";
import { Button } from "@/components";

import * as styles from "./page.css";

const CompletePage = () => {
  return (
    <main className={styles.container}>
      <Link href="/" className={styles.skip}>
        건너뛰기
      </Link>

      <section className={styles.content}>
        <Image
          src={catSuccessImage}
          alt=""
          width={130}
          height={175}
          unoptimized
        />
        <h1 className={styles.title}>
          {/* TODO: 서버에서 가져오는 값으로 닉네임 교체 */}
          <strong className={styles.nickname}>닉네임</strong>님의 어장이
          만들어졌어요!
        </h1>
        <p className={styles.description}>
          첫 출조를 기록하고 내 어항에 첫 물고기를 넣어 보세요
        </p>
      </section>

      <Button href="/onboarding/aquarium">내 어항 꾸미러 가기</Button>
    </main>
  );
};

export default CompletePage;
