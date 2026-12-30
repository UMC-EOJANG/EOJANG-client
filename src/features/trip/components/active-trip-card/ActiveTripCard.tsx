import Link from "next/link";

import * as styles from "./ActiveTripCard.css";

interface ActiveTripCardProps {
  location: string;
  elapsedTime: string;
  catchCount: number;
}

const ActiveTripCard = ({
  location,
  elapsedTime,
  catchCount,
}: ActiveTripCardProps) => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <p className={styles.title}>출조 진행 중 · {location}</p>
        <p className={styles.description}>
          {elapsedTime}째 · 조과 {catchCount}마리
        </p>
      </div>

      {/* TODO: 진행 중인 출조 화면 경로 확정 후 적용 */}
      <Link href="/trip" className={styles.resumeButton}>
        이어하기
      </Link>
    </section>
  );
};

export default ActiveTripCard;
