import Link from "next/link";
import { useState } from "react";
import { Button, PasswordInput, Text } from "@repo/ui";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  return (
    <article className="flex flex-1 flex-col justify-between">
      <section className="flex flex-col gap-4 self-stretch">
        <div className="flex-1 flex flex-col gap-2 self-stretch">
          <Text variant={"label"}>새 비밀번호</Text>
          <PasswordInput
            placeholder="새 비밀번호를 입력해주세요."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="flex-1 flex flex-col gap-2 self-stretch">
          <Text variant={"label"}>새 비밀번호 확인</Text>

          <PasswordInput
            placeholder="새 비밀번호를 다시 입력해주세요."
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
          />
        </div>
      </section>

      <Link href="/signin" className="w-full">
        <Button
          disabled={
            !password.trim() ||
            !passwordConfirm.trim() ||
            password !== passwordConfirm
          }
        >
          변경
        </Button>
      </Link>
    </article>
  );
}
