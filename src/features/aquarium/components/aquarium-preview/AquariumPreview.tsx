import Link from "next/link";

import * as styles from "./AquariumPreview.css";

const AquariumPreview = () => {
  return (
    <Link
      href="/collection"
      className={styles.container}
      aria-label="어종 도감 보기"
    >
      {/* TODO: 디자인 확정 후 어항 이미지 및 물고기 애니메이션 구현 */}
    </Link>
  );
};

export default AquariumPreview;
