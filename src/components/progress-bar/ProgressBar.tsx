import * as styles from "./ProgressBar.css";

interface ProgressBarProps {
  value: number;
  max: number;
}

const ProgressBar = ({ value, max }: ProgressBarProps) => {
  const progress = max > 0 ? (value / max) * 100 : 0;

  return (
    <div className={styles.container}>
      <div className={styles.progress} style={{ width: `${progress}%` }} />
    </div>
  );
};

export default ProgressBar;
