import { Header } from "@/components";
import { CommunityFeed } from "@/features/community/components";
import type { PostCardProps } from "@/features/community/components/post-card/PostCard";

import * as styles from "./page.css";

// TODO: API 연동 후 실제 게시글 데이터 적용
const posts: PostCardProps[] = [
  {
    postId: 1,
    category: "조황 공유",
    title: "오늘 을왕리 우럭 대박났어요",
    content:
      "오후 들물 타이밍에 연속 입질 왔어요. 채비는 바닥 공략용으로 사용했습니다.",
    nickname: "물멍러",
    level: 3,
    createdAt: "10분 전",
    commentCount: 12,
    hasImage: true,
  },
  {
    postId: 2,
    category: "동행 모집",
    title: "주말 시화방조제 같이 가실 분",
    content: "11/15(토) 새벽 출발 예정이에요. 초보도 환영해요!",
    nickname: "바다사나이",
    level: 5,
    createdAt: "10분 전",
    commentCount: 4,
    hasImage: true,
  },
  {
    postId: 3,
    category: "어종 질문",
    title: "이 물고기 이름이 뭔가요?",
    content: "사진 첨부했어요. 우럭이랑 비슷한데 색이 좀 달라요.",
    nickname: "낚린이",
    level: 1,
    createdAt: "10분 전",
    commentCount: 7,
    hasImage: true,
  },
];

export default function CommunityPage() {
  return (
    <>
      {/* 헤더 */}
      <Header title="커뮤니티" />

      <main className={styles.container}>
        {/* 커뮤니티 피드 */}
        <CommunityFeed posts={posts} />
      </main>
    </>
  );
}
