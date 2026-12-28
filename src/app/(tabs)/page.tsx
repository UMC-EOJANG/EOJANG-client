import ActiveTripCard from "@/features/trip/components/active-trip-card/ActiveTripCard";
import UserGreeting from "@/features/user/components/user-greeting/UserGreeting";
import SpotConditionCard from "@/features/spot-condition/components/spot-condition-card/SpotConditionCard";
import AquariumCard from "@/features/aquarium/components/aquarium-card/AquariumCard";
import MonthlyTripStats from "@/features/trip/components/monthly-trip-stats/MonthlyTripStats";
import StartTripButton from "@/features/trip/components/start-trip-button/StartTripButton";
import * as styles from "./page.css";

export default function Home() {
  // TODO: API 연동 후 실제 출조 진행 여부 및 출조 기록 존재 여부 확인
  const isTripActive = false;
  const hasTripHistory = true;

  return (
    <main className={styles.container}>
      {/* 출조 진행 여부에 따른 상단 영역 */}
      {/* TODO: 사용자 정보 및 진행 중인 출조 정보 API 연동 */}
      {isTripActive ? (
        <ActiveTripCard
          location="인천 영종도 을왕리"
          elapsedTime="2시간 12분"
          catchCount={3}
        />
      ) : (
        <UserGreeting nickname="물멍러" />
      )}

      {/* 낚시터 컨디션 카드 */}
      <SpotConditionCard />

      {/* 나의 어항 */}
      {/* TODO: 도감 수집 현황 API 연동 */}
      <AquariumCard
        collectedCount={hasTripHistory ? 12 : 0}
        totalCount={55}
      />

      {/* 이번 달 출조 통계 */}
      {/* TODO: 출조 통계 API 연동 */}
      {hasTripHistory && (
        <MonthlyTripStats
          tripCount={4}
          catchCount={17}
          largestFish={{
            name: "우럭",
            length: 32.5,
          }}
        />
      )}

      {/* 출조 시작하기 버튼 */}
      {!hasTripHistory && !isTripActive && <StartTripButton />}
    </main>
  );
}