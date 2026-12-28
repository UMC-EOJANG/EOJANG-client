import * as styles from "./CategoryChip.css";

interface CategoryChipProps {
  label: string;
  isSelected?: boolean;
  as?: "button" | "span";
}

const CategoryChip = ({
  label,
  isSelected = false,
  as = "button",
}: CategoryChipProps) => {
  if (as === "span") {
    return <span className={styles.chip}>{label}</span>;
  }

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