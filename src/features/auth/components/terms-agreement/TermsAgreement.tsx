"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components";

import Checkbox from "../checkbox/Checkbox";
import * as styles from "./TermsAgreement.css";

const TERMS = [
  { id: "service", label: "서비스 이용약관 동의", required: true },
  { id: "privacy", label: "개인정보 수집 및 이용 동의", required: true },
  { id: "location", label: "위치기반서비스 이용약관 동의", required: false },
  { id: "marketing", label: "마케팅 정보 수신 동의", required: false },
];

const TermsAgreement = () => {
  const router = useRouter();
  const [checked, setChecked] = useState<string[]>([]); // 체크된 id 목록

  const allChecked = checked.length === TERMS.length;
  const canProceed = TERMS.filter((t) => t.required).every((t) =>
    checked.includes(t.id),
  );

  const toggle = (id: string) =>
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    );

  const handleAll = () => setChecked(allChecked ? [] : TERMS.map((t) => t.id));

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/onboarding/profile");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>약관 동의</legend>

        <Checkbox checked={allChecked} onChange={handleAll}>
          전체 동의
        </Checkbox>
        <hr className={styles.divider} />

        {TERMS.map((term) => (
          <div key={term.id} className={styles.item}>
            <Checkbox
              checked={checked.includes(term.id)}
              onChange={() => toggle(term.id)}
            >
              {term.label} ({term.required ? "필수" : "선택"})
            </Checkbox>
            {/* TODO: [보기] 동작 확정 후 교체 (같은 탭 이동 시 체크 상태 유지용 zustand 필요) */}
            <button
              type="button"
              className={styles.view}
              aria-label={`${term.label} 보기`}
            >
              보기
            </button>
          </div>
        ))}
      </fieldset>

      <p className={styles.notice}>
        위치기반서비스에 동의하지 않아도 가입할 수 있어요.
        <br />
        [현재 위치] 기능만 제한돼요.
      </p>

      <Button type="submit" className={styles.submit} disabled={!canProceed}>
        다음
      </Button>
    </form>
  );
};

export default TermsAgreement;
