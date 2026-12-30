import Link from "next/link";

import type { PostCategory } from "@/features/community/constants";

import CategoryChip from "../category-chip/CategoryChip";
import * as styles from "./PostCard.css";

export interface PostCardProps {
  postId: number;
  category: PostCategory;
  title: string;
  content: string;
  nickname: string;
  level: number;
  createdAt: string;
  commentCount: number;
  hasImage: boolean;
}

const PostCard = ({
  postId,
  category,
  title,
  content,
  nickname,
  level,
  createdAt,
  commentCount,
  hasImage,
}: PostCardProps) => {
  return (
    <Link href={`/post/${postId}`} className={styles.container}>
      {/* 게시글 콘텐츠 */}
      <div className={styles.postContent}>
        <div className={styles.textContent}>
          <CategoryChip label={category} as="span" />
          <p className={styles.title}>{title}</p>
          <p className={styles.content}>{content}</p>
        </div>

        {/* 게시글 썸네일 */}
        {/* TODO: API 연동 후 게시글 이미지 적용 */}
        {hasImage && <div className={styles.thumbnail}></div>}
      </div>

      {/* 게시글 정보 */}
      <div className={styles.postInfo}>
        <span>
          {nickname} · Lv.{level} · {createdAt}
        </span>
        <span>댓글 {commentCount}</span>
      </div>

      {/* 구분선 */}
      <div className={styles.divider}></div>
    </Link>
  );
};

export default PostCard;
