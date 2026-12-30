import Link from "next/link";

import { RightIcon } from "@/assets/icons";

import * as styles from "./SpotConditionCard.css";

const SpotConditionCard = () => {
  return (
    <Link href="/map" className={styles.container}>
      {/* TODO: 디자인 확정 후 지도 아이콘 적용 */}
      <span className={styles.mapIcon} />

      <div className={styles.content}>
        <p className={styles.title}>낚시터 컨디션 확인하기</p>
        <p className={styles.description}>
          지역별 날씨 · 물때 · 낚시지수를 한눈에
        </p>
      </div>

      <RightIcon className={styles.arrowIcon} aria-hidden="true" />
    </Link>
  );
};

export default SpotConditionCard;
