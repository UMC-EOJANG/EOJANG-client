import Link from "next/link";
import { RightIcon } from "@/assets/icons";
import AquariumPreview from "../aquarium-preview/AquariumPreview";
import CollectionProgressBar from "@/features/collection/components/collection-progress-bar/CollectionProgressBar";
import * as styles from "./AquariumCard.css";

interface AquariumCardProps {
  collectedCount: number;
  totalCount: number;
}

const AquariumCard = ({
  collectedCount,
  totalCount,
}: AquariumCardProps) => {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.title}>나의 어항</p>

        <Link href="/collection" className={styles.collectionLink}>
          도감 {collectedCount} / {totalCount}종
          <RightIcon className={styles.arrowIcon} aria-hidden="true" />
        </Link>
      </div>

      {/* 어항 미리보기 */}
      <AquariumPreview />

      {/* 도감 수집 진행률 */}
      <CollectionProgressBar
        collectedCount={collectedCount}
        totalCount={totalCount}
      />
    </section>
  );
};

export default AquariumCard;