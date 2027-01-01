import { z } from "zod";

export const NICKNAME_FORMAT_MESSAGE =
  "2~10자의 한글, 영문, 숫자만 사용할 수 있어요";
export const NICKNAME_DUPLICATE_MESSAGE = "이미 사용 중인 닉네임이에요";

export const nicknameSchema = z.object({
  nickname: z
    .string()
    .regex(/^[가-힣a-zA-Z0-9]{2,10}$/, NICKNAME_FORMAT_MESSAGE),
});

export type NicknameValues = z.infer<typeof nicknameSchema>;
