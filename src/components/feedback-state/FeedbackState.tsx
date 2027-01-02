import { ReactNode } from "react";

import * as styles from "./FeedbackState.css";

interface FeedbackStateProps {
  image?: ReactNode;
  title?: ReactNode;
  description?: string;
}

const FeedbackState = ({ image, title, description }: FeedbackStateProps) => {
  return (
    <div className={styles.container}>
      {image}
      {title && <h1 className={styles.title}>{title}</h1>}
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
};

export default FeedbackState;
