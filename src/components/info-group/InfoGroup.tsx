import * as styles from "./InfoGroup.css";
import InfoItem from "./InfoItem";

interface InfoData {
  label: string;
  value: string;
}

interface InfoGroupProps {
  items: [InfoData, InfoData, InfoData];
}

const InfoGroup = ({ items }: InfoGroupProps) => {
  return (
    <div className={styles.container}>
      {items.map(({ label, value }) => (
        <InfoItem key={label} label={label} value={value} />
      ))}
    </div>
  );
};

export default InfoGroup;
