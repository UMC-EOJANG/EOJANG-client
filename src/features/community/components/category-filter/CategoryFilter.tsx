import { Chip } from "@/components";
import {
  CATEGORY_FILTERS,
  type CategoryFilterValue,
} from "@/features/community/constants";

import * as styles from "./CategoryFilter.css";

interface CategoryFilterProps {
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
}

const CategoryFilter = ({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) => {
  return (
    <div className={styles.container}>
      {CATEGORY_FILTERS.map((category) => (
        <Chip
          key={category}
          label={category}
          isSelected={category === selectedCategory}
          onClick={() => onCategoryChange(category)}
        />
      ))}
    </div>
  );
};

export default CategoryFilter;
