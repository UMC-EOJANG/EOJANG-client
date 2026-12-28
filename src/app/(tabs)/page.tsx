import ActiveTripCard from "@/features/trip/components/active-trip-card/ActiveTripCard";
import UserGreeting from "@/features/user/components/user-greeting/UserGreeting";
import SpotConditionCard from "@/features/spot-condition/components/spot-condition-card/SpotConditionCard";
import AquariumCard from "@/features/aquarium/components/aquarium-card/AquariumCard";

export default function Home() {
  // TODO: API 연동 후 실제 출조 진행 여부 확인
  const isTripActive = false;

  return (
    <main>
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
      {/* TODO: 도감 수집 현황 및 출조 통계 API 연동 */}
      <AquariumCard
        collectedCount={12}
        totalCount={55}
        monthlyStats={{
          tripCount: 4,
          catchCount: 17,
          largestFish: {
            name: "우럭",
            length: 32.5,
          },
        }}
      />
    </main>
  );
}