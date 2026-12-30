import * as styles from "./TripStatItem.css";

interface TripStatItemProps {
  label: string;
  value: string;
}

const TripStatItem = ({ label, value }: TripStatItemProps) => {
  return (
    <div className={styles.container}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
    </div>
  );
};

export default TripStatItem;
