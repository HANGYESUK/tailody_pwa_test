import { useEffect, useState } from "react";
import {
  Button,
  LoadingComponent,
  PasswordInput,
  Text,
  toastMessage,
} from "@repo/ui";
import { useNavigate, useSearchParams } from "react-router-dom";
import useHeaderUpdate from "@/hook/useHeaderUpdate.ts";
import { useMutation } from "@tanstack/react-query";
import patchPasswordReset from "@/api/auth/postPasswordReset.ts";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const [params] = useSearchParams();
  const token = params.get("token");

  useEffect(() => {
    if (!token) {
      toastMessage({
        message: "잘못된 접근 입니다. 다시 시도해주세요.",
        type: "error",
      });
      navigate(-1);
    }
  }, [token]);

  useHeaderUpdate({
    showBack: false,
    title: "비밀번호 재설정",
  });

  const navigate = useNavigate();

  const { mutateAsync: passwordReset, isPending } = useMutation({
    mutationFn: patchPasswordReset,
  });

  if (token) {
    return (
      <article className="flex flex-1 flex-col justify-between">
        {isPending && <LoadingComponent fullScreen={true} />}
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
        <div className="fixed bottom-0 left-0 right-0 p-4 pb-6 bg-white max-w-md mx-auto">
          <Button
            disabled={
              !password.trim() ||
              !passwordConfirm.trim() ||
              password !== passwordConfirm
            }
            onClick={async () => {
              await passwordReset({
                bodyParams: {
                  newPassword: password,
                },
                resetToken: token,
              })
                .then((data) => {
                  if (data.success) {
                    toastMessage({
                      message: "비밀번호가 변경되었습니다.",
                    });
                    navigate("/login");
                  } else if (!data.success && data.message) {
                    toastMessage({
                      message: data.message,
                      type: "error",
                    });
                  }
                })
                .catch((err) => {
                  toastMessage({
                    message: err.error,
                    type: "error",
                  });
                });
            }}
          >
            변경
          </Button>
        </div>
      </article>
    );
  }
}
