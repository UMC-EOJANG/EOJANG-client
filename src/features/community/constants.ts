export const POST_CATEGORIES = [
  "조황 공유",
  "어종 질문",
  "동행 모집",
  "지역 날씨 질문",
] as const;

export const CATEGORY_FILTERS = ["전체", ...POST_CATEGORIES] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];
export type CategoryFilterValue = (typeof CATEGORY_FILTERS)[number];
