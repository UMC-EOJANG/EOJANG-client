// 변경·신규 .ts/.tsx 파일에 eslint 레이아웃 정렬과 prettier 포맷을 적용한다.
// 셸 문법을 쓰지 않아 macOS, Windows 모두 같은 명령어로 동작한다.
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const git = (args) =>
  execFileSync("git", args, { encoding: "utf8" })
    .split(/\r?\n/)
    .filter(Boolean);

const files = [
  ...git([
    "diff",
    "--name-only",
    "--diff-filter=d",
    "HEAD",
    "--",
    "*.ts",
    "*.tsx",
  ]),
  ...git(["ls-files", "-o", "--exclude-standard", "--", "*.ts", "*.tsx"]),
];
if (files.length === 0) process.exit(0);

// .bin 래퍼(Windows는 .cmd)를 거치지 않고 node로 실행 파일을 직접 실행한다.
const run = (bin, args) => {
  const script = fileURLToPath(
    new URL(`../node_modules/${bin}`, import.meta.url),
  );
  const { status } = spawnSync(process.execPath, [script, ...args], {
    stdio: "inherit",
  });
  if (status !== 0) process.exit(status ?? 1);
};

run("eslint/bin/eslint.js", ["--fix", "--fix-type", "layout", ...files]);
run("prettier/bin/prettier.cjs", ["--write", ...files]);
