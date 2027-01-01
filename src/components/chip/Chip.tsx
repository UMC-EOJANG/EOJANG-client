"use client";

import * as styles from "./Chip.css";

interface ChipProps {
  label: string;
  isSelected?: boolean;
  onClick?: () => void;
}

const Chip = ({ label, isSelected = false, onClick }: ChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={isSelected ? styles.selected : styles.chip}
      onClick={onClick}
      onFocus={(e) =>
        e.currentTarget.scrollIntoView({
          inline: "nearest",
          block: "nearest",
        })
      }
    >
      {label}
    </button>
  );
};

export default Chip;
