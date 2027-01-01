"use client";

import { useState } from "react";

import type { CategoryFilterValue } from "@/features/community/constants";

import CategoryFilter from "../category-filter/CategoryFilter";
import EmptyPostList from "../empty-post-list/EmptyPostList";
import type { PostCardProps } from "../post-card/PostCard";
import PostList from "../post-list/PostList";
import WritePostButton from "../write-post-button/WritePostButton";
import * as styles from "./CommunityFeed.css";

interface CommunityFeedProps {
  posts: PostCardProps[];
}

const CommunityFeed = ({ posts }: CommunityFeedProps) => {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>("전체");

  // TODO: API 연동 후 선택된 카테고리에 따른 게시글 조회
  const filteredPosts =
    selectedCategory === "전체"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <>
      {/* 카테고리 필터 */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* 게시글 목록 */}
      {filteredPosts.length > 0 ? (
        <PostList posts={filteredPosts} />
      ) : (
        <EmptyPostList />
      )}

      {/* 글쓰기 버튼 */}
      <div className={styles.writeButtonArea}>
        <WritePostButton />
      </div>
    </>
  );
};

export default CommunityFeed;
