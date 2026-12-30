import * as styles from "./EmptyPostList.css";

const EmptyPostList = () => {
  return (
    <div className={styles.container}>
      {/* TODO: 디자인 확정 후 마스코트 이미지 적용 */}
      <div className={styles.mascot}></div>
      <p className={styles.title}>첫 글을 남겨 보세요!</p>
      <p className={styles.description}>
        조황 공유, 어종 질문, 동행 모집 무엇이든 좋아요.
      </p>
    </div>
  );
};

export default EmptyPostList;
