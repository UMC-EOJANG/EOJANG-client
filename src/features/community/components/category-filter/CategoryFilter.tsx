"use client";

import { useState } from "react";

import { Chip } from "@/components";
import { CATEGORY_FILTERS } from "@/features/community/constants";

import * as styles from "./CategoryFilter.css";

const CategoryFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState("전체");

  return (
    <div className={styles.container}>
      {CATEGORY_FILTERS.map((category) => (
        <Chip
          key={category}
          label={category}
          isSelected={category === selectedCategory}
          onClick={() => setSelectedCategory(category)}
        />
      ))}
    </div>
  );
};

export default CategoryFilter;
