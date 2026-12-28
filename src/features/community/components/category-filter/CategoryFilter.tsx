import CategoryChip from "../category-chip/CategoryChip";
import * as styles from "./CategoryFilter.css";

const CategoryFilter = () => {
  return (
    <div className={styles.container}>
      <CategoryChip label="전체" isSelected={true} />
      <CategoryChip label="조황 공유" isSelected={false} />
      <CategoryChip label="어종 질문" isSelected={false} />
      <CategoryChip label="동행 모집" isSelected={false} />
      <CategoryChip label="지역 날씨 질문" isSelected={false} />
    </div>
  );
};

export default CategoryFilter;