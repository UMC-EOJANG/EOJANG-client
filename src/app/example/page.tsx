"use client";
import { MoreHorizontalIcon } from "@/assets/icons";
import { BottomSheet, Button, Header, Modal } from "@/components";
import useModal from "@/lib/useModal";

import * as styles from "./page.css";

const ExamplePage = () => {
  const singleModal = useModal(); // 실제 사용할 때에는 모달 용도 맞춰서 이름 작성
  const doubleModal = useModal();
  const dangerModal = useModal();
  const boxModal = useModal();
  const badgeModal = useModal();
  const sheet = useModal();

  return (
    <div className={styles.container}>
      {/* 헤더 */}
      <Header title="출조" />
      <Header title="어종 상세" showBack />
      <Header
        title="리포트 수정"
        showBack
        rightAction={
          <button type="button" onClick={() => {}}>
            <MoreHorizontalIcon />
          </button>
        }
      />

      {/* 버튼 */}
      <div className={styles.buttonGroup}>
        <Button>primary / large (기본)</Button>
        <Button size="medium">primary / medium</Button>
        <Button variant="secondary">secondary / large</Button>
        <Button variant="secondary" size="medium">
          secondary / medium
        </Button>
        <Button variant="red">red / large</Button>
        <Button variant="red" size="medium">
          red / medium
        </Button>
        <Button disabled>primary / disabled</Button>
        <Button variant="secondary" disabled>
          secondary / disabled
        </Button>
        <Button href="/">링크 버튼 (href)</Button>
        <Button onClick={() => alert("클릭")}>onClick 버튼</Button>
      </div>

      {/* 버튼 2개 나란히 (모달 취소/저장) */}
      <div className={styles.buttonRow}>
        <Button variant="secondary" size="medium">
          취소
        </Button>
        <Button size="medium">저장</Button>
      </div>

      {/* 모달 */}
      <div className={styles.buttonGroup}>
        <Button variant="primary" size="medium" onClick={singleModal.onOpen}>
          모달: 버튼 1개
        </Button>
        <Button variant="secondary" size="medium" onClick={doubleModal.onOpen}>
          모달: 버튼 2개
        </Button>
        <Button variant="red" size="medium" onClick={dangerModal.onOpen}>
          모달: 삭제 (red)
        </Button>
        <Button variant="secondary" size="medium" onClick={boxModal.onOpen}>
          모달: 추가 박스
        </Button>
        <Button variant="secondary" size="medium" onClick={badgeModal.onOpen}>
          모달: 이미지 + 버튼 동작
        </Button>
        <Button variant="secondary" size="medium" onClick={sheet.onOpen}>
          바텀시트
        </Button>
      </div>

      <Modal
        open={singleModal.open}
        onClose={singleModal.onClose}
        buttons="single"
        title="이용이 제한된 계정이에요"
        description={"운영 정책 위반으로\n2026.11.20까지 이용할 수 없어요."}
      />
      <Modal
        open={doubleModal.open}
        onClose={doubleModal.onClose}
        title="이 리포트를 저장할까요?"
        description="수정을 완료하면 리포트 카드 · 도감 · 
랭킹 · 경험치가 다시 계산돼요."
        primaryText="저장"
      />
      <Modal
        open={dangerModal.open}
        onClose={dangerModal.onClose}
        danger
        title="이 조과를 삭제할까요?"
        description="삭제하면 이 조과로 받은 경험치도 함께 사라져요."
        primaryText="삭제"
      />
      <Modal
        open={boxModal.open}
        onClose={boxModal.onClose}
        buttons="single"
        title="레벨 안내"
      >
        <div>추가 내용 영역</div>
      </Modal>
      <Modal
        open={badgeModal.open}
        onClose={badgeModal.onClose}
        media={<div className={styles.badgeImage} />}
        title="'새벽을 여는 자' 배지를 받았어요!"
        description="오전 6시 이전에 출조를 시작했어요."
        secondaryText="닫기"
        primaryText="배지 보기"
        onPrimary={() => {
          alert("배지 보기 (페이지 이동)");
          badgeModal.onClose();
        }}
      />
      <BottomSheet open={sheet.open} onClose={sheet.onClose} title="장소 정보">
        <div>시트 내용 영역</div>
      </BottomSheet>
    </div>
  );
};

export default ExamplePage;
