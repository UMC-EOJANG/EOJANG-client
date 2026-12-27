import UserGreeting from "@/features/user/components/user-greeting/UserGreeting";
import SpotConditionCard from "@/features/spot-condition/components/spot-condition-card/SpotConditionCard";

export default function Home() {
  return (
    <main>
      {/* 사용자 인사말 */}
      {/* TODO: 사용자 정보 API 연동 후 닉네임 전달 */}
      <UserGreeting nickname="물멍러" />

      {/* 낚시터 컨디션 카드 */}
      <SpotConditionCard />
    </main>
  );
}