import Link from "next/link";
import AquariumPreview from "../aquarium-preview/AquariumPreview";
import CollectionProgressBar from "@/features/collection/components/collection-progress-bar/CollectionProgressBar";
import MonthlyTripStats, { type MonthlyTripStatsProps } from "@/features/trip/components/monthly-trip-stats/MonthlyTripStats";
import * as styles from "./AquariumCard.css";

interface AquariumCardProps {
  collectedCount: number;
  totalCount: number;
  monthlyStats: MonthlyTripStatsProps;
}

const AquariumCard = ({
  collectedCount,
  totalCount,
  monthlyStats,
}: AquariumCardProps) => {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.title}>나의 어항</p>

        <Link href="/collection" className={styles.collectionLink}>
          도감 {collectedCount} / {totalCount}종 &gt;
        </Link>
      </div>

      {/* 어항 미리보기 */}
      <AquariumPreview />

      {/* 도감 수집 진행률 */}
      <CollectionProgressBar
        collectedCount={collectedCount}
        totalCount={totalCount}
      />

      {/* 이번 달 출조 통계 */}
      <MonthlyTripStats {...monthlyStats} />
    </section>
  );
};

export default AquariumCard;