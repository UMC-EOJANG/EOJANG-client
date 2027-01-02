import Link from "next/link";

import { BellIcon } from "@/assets/icons";
import { Button, Header, InfoGroup } from "@/components";
import { AquariumCard } from "@/features/aquarium/components";
import { SpotConditionCard } from "@/features/spot-condition/components";
import { ActiveTripCard } from "@/features/trip/components";
import { UserGreeting } from "@/features/user/components";

import * as styles from "./page.css";

export default function HomePage() {
  // TODO: API 연동 후 실제 출조 진행 여부 및 출조 기록 존재 여부 확인
  const isTripActive = false;
  const hasTripHistory = true;

  return (
    <>
      {/* 헤더 */}
      {/* TODO: 알림 화면 확정 후 이동 경로 연결 */}
      <Header
        title="어장관리"
        rightAction={
          <Link href="/notifications" aria-label="알림">
            <BellIcon aria-hidden="true" />
          </Link>
        }
      />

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
          <InfoGroup
            items={[
              { label: "이번 달 출조", value: "4회" },
              { label: "조과", value: "17마리" },
              { label: "최대어", value: "우럭 32.5cm" },
            ]}
          />
        )}

        {/* 출조 시작하기 버튼 */}
        {!hasTripHistory && !isTripActive && (
          <Button href="/trip">출조 시작하기</Button>
        )}
      </main>
    </>
  );
}
