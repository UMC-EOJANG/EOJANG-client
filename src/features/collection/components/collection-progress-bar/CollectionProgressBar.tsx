import * as styles from "./CollectionProgressBar.css";

interface CollectionProgressBarProps {
  collectedCount: number;
  totalCount: number;
}

const CollectionProgressBar = ({
  collectedCount,
  totalCount,
}: CollectionProgressBarProps) => {
  const progress = totalCount > 0
    ? (collectedCount / totalCount) * 100
    : 0;

  return (
    <div className={styles.container}>
      <div
        className={styles.progress}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default CollectionProgressBar;