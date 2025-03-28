import { Button, Input, LoadingComponent, Text } from "@repo/ui";
import { useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useForm } from "react-hook-form";
import postPasswordResetRequest, {
  PostPasswordResetRequestPayload,
} from "@/api/auth/postPasswordResetRequest";
import RequsetComplete from "@/pages/(auth)/find-password/RequsetComplete.tsx";
import { useMutation } from "@tanstack/react-query";

export default function FindPasswordPage() {
  useHeaderUpdate({
    showBack: true,
    title: "비밀번호 재설정",
  });

  const {
    register,
    watch,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<PostPasswordResetRequestPayload>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
    },
  });
  const [isResetPassword, setIsResetPassword] = useState(false);

  const { mutateAsync: passwordReset, isPending } = useMutation({
    mutationFn: ({ email }: { email: string }) =>
      postPasswordResetRequest({ email }),
  });

  const handleVerificationConfirm = async (
    data: PostPasswordResetRequestPayload,
  ) => {
    const result = await passwordReset({ ...data });
    if (result.success) {
      setIsResetPassword(true);
    }
  };

  if (isResetPassword) {
    return <RequsetComplete />;
  }

  return (
    <form
      id={"passwordResetRequestForm"}
      onSubmit={handleSubmit(handleVerificationConfirm)}
    >
      {isPending && <LoadingComponent fullScreen={true} />}
      <article className=" flex flex-1 flex-col items-center justify-between">
        <section className="w-full flex flex-col gap-4 self-stretch">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <div className={"flex flex-col items-start justify-start my-2"}>
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={"font-semibold"}
                >
                  가입한 이메일 주소를 입력하세요.
                </Text>
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={"font-semibold"}
                >
                  비밀번호 재설정 링크를 보내드립니다.
                </Text>
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이메일(아이디)</Text>
                  <Input
                    {...register("email", {
                      required: "이메일을 필수값 입니다.",
                      validate: {
                        pattern: (value) => {
                          const emailRegex =
                            /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
                          return (
                            emailRegex.test(value) ||
                            "올바른 이메일 형식이 아닙니다"
                          );
                        },
                      },
                    })}
                    onChange={(e) => {
                      setValue("email", e.target.value);
                    }}
                    placeholder="이메일(아이디)를 입력해 주세요"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="fixed bottom-0 mb-4 px-4 w-full bg-white">
          <Button
            disabled={!watch("email") && !isValid}
            type="submit"
            form={"passwordResetRequestForm"}
          >
            다음
          </Button>
        </div>
      </article>
    </form>
  );
}
