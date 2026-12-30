import * as styles from "./MonthlyTripStats.css";
import TripStatItem from "./TripStatItem";

export interface MonthlyTripStatsProps {
  tripCount: number;
  catchCount: number;
  largestFish: {
    name: string;
    length: number;
  } | null;
}

const MonthlyTripStats = ({
  tripCount,
  catchCount,
  largestFish,
}: MonthlyTripStatsProps) => {
  return (
    <div className={styles.container}>
      <TripStatItem label="이번 달 출조" value={`${tripCount}회`} />
      <TripStatItem label="조과" value={`${catchCount}마리`} />
      <TripStatItem
        label="최대어"
        value={
          largestFish
            ? `${largestFish.name} ${largestFish.length}cm`
            : "기록 없음"
        }
      />
    </div>
  );
};

export default MonthlyTripStats;
