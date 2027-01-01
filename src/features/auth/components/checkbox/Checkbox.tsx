import * as styles from "./Checkbox.css";

interface Props {
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
}
const Checkbox = ({ checked, onChange, children }: Props) => {
  return (
    <label className={styles.label}>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        onChange={onChange}
      />
      <span className={styles.box} aria-hidden="true"></span>
      <span className={styles.text}>{children}</span>
    </label>
  );
};

export default Checkbox;
