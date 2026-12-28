import UserGreeting from "@/features/user/components/user-greeting/UserGreeting";
import SpotConditionCard from "@/features/spot-condition/components/spot-condition-card/SpotConditionCard";
import AquariumCard from "@/features/aquarium/components/aquarium-card/AquariumCard";

export default function Home() {
  return (
    <main>
      {/* 사용자 인사말 */}
      {/* TODO: 사용자 정보 API 연동 후 닉네임 전달 */}
      <UserGreeting nickname="물멍러" />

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