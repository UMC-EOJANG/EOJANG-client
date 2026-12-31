// Figma Text Styles (폰트: Noto Sans KR, 자간 0%)
// 이름 규칙: B=Bold(700), M=Medium(500), R=Regular(400) + 글자 크기
// 사용: style({ ...font.body.m16, color: color.black[100] })

const BOLD = 700;
const MEDIUM = 500;
const REGULAR = 400;

export const font = {
  display: {
    b24: { fontSize: "24px", fontWeight: BOLD, lineHeight: "34px" },
    r24: { fontSize: "24px", fontWeight: REGULAR, lineHeight: "34px" },
  },
  heading: {
    m18: { fontSize: "18px", fontWeight: MEDIUM, lineHeight: "140%" },
    m16: { fontSize: "16px", fontWeight: MEDIUM, lineHeight: "20px" },
  },
  title: {
    b18: { fontSize: "18px", fontWeight: BOLD, lineHeight: "140%" },
    m16: { fontSize: "16px", fontWeight: MEDIUM, lineHeight: "24px" },
  },
  body: {
    m20: { fontSize: "20px", fontWeight: MEDIUM, lineHeight: "140%" },
    m16: { fontSize: "16px", fontWeight: MEDIUM, lineHeight: "24px" },
    r16: {
      fontSize: "16px",
      fontWeight: REGULAR,
      lineHeight: "140%",
      letterSpacing: "-0.01em",
    },
    r14: { fontSize: "14px", fontWeight: REGULAR, lineHeight: "21px" },
    m12: { fontSize: "12px", fontWeight: MEDIUM, lineHeight: "18px" },
  },
  label: {
    r14: { fontSize: "14px", fontWeight: REGULAR, lineHeight: "14px" },
  },
  caption: {
    r12: { fontSize: "12px", fontWeight: REGULAR, lineHeight: "140%" },
  },
} as const;
