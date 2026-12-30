import Link from "next/link";

import * as styles from "./StartTripButton.css";

const StartTripButton = () => {
  return (
    <Link href="/trip" className={styles.container}>
      출조 시작하기
    </Link>
  );
};

export default StartTripButton;
