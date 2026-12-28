import * as styles from "./CategoryChip.css";

interface CategoryChipProps {
  label: string;
  isSelected: boolean;
}

const CategoryChip = ({
  label,
  isSelected,
}: CategoryChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={isSelected ? styles.selected : styles.chip}
    >
      {label}
    </button>
  );
};

export default CategoryChip;