import { CATEGORY_FILTERS } from "@/features/community/constants";

import CategoryChip from "../category-chip/CategoryChip";
import * as styles from "./CategoryFilter.css";

const CategoryFilter = () => {
  return (
    <div className={styles.container}>
      {CATEGORY_FILTERS.map((category) => (
        <CategoryChip
          key={category}
          label={category}
          isSelected={category === "전체"}
        />
      ))}
    </div>
  );
};

export default CategoryFilter;
