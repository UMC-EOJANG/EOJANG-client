import * as styles from "./UserGreeting.css";

interface UserGreetingProps {
  nickname: string;
}

const UserGreeting = ({ nickname }: UserGreetingProps) => {
  return (
    <section className={styles.container}>
      <div className={styles.greetingText}>
        <p className={styles.nickname}>{nickname}님,</p>
        <p className={styles.message}>
          오늘도 손맛 보러 가볼까요?
        </p>
      </div>

      {/* TODO: 디자인 확정 후 마스코트 이미지 적용 */}
      <span className={styles.mascot}></span>
    </section>
  );
};

export default UserGreeting;