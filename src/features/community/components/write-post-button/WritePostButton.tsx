import Link from "next/link";

import * as styles from "./WritePostButton.css";

const WritePostButton = () => {
  return (
    <Link href="/post/write" className={styles.container}>
      + 글쓰기
    </Link>
  );
};

export default WritePostButton;
