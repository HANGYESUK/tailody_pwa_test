"use client";

import Link from "next/link";
import Image from "next/image";
import { useToggle } from "react-use";

import {
  Button,
  Checkbox,
  Input,
  Modal,
  PasswordInput,
  Text,
  toastMessage,
} from "@repo/ui";
import { useForm } from "react-hook-form";
import postLogin, { PostLoginPayload } from "@/api/auth/postLogin";
import { useInputError } from "@/hook/useInputError";
import { useMutation } from "@tanstack/react-query";

type LoginFormType = PostLoginPayload;

const LoginPage = () => {
  const [open, setOpen] = useToggle(false);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>();

  const { getInputError } = useInputError<LoginFormType>({ formError: errors });

  const { mutateAsync: loginMutate } = useMutation({
    mutationFn: postLogin,
  });

  const onSubmit = async (data: LoginFormType) => {
    const result = await loginMutate({ ...data });

    if (result.success) {
      toastMessage({ message: "로그인 성공!" });
    } else {
      toastMessage({
        message: "로그인 중 오류가 발생했습니다.",
        type: "error",
      });
    }
  };

  return (
    <div>
      <form
        id="loginForm"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(onSubmit)(e);
        }}
      >
        <article className="h-full flex flex-1 flex-col items-center justify-center gap-10">
          {/* 로고 섹션 */}
          <Image src="/images/logo.png" alt="logo" width={350} height={100} />
          {/* 폼 섹션 */}
          <section className="flex flex-col gap-4 self-stretch">
            <div className="flex-1 flex flex-col gap-2 self-stretch">
              <Text variant={"label"}>이메일(아이디)</Text>
              <Input
                placeholder="이메일(아이디)를 입력해 주세요"
                {...register("email", {
                  required: "아이디(이메일)은 필수값 입니다.",
                })}
                status={getInputError("email")}
              />
            </div>

            <div className="flex-1 flex flex-col gap-2 self-stretch">
              <Text variant={"label"}>비밀번호</Text>
              <PasswordInput
                placeholder="비밀번호를 입력해 주세요"
                {...register("password", {
                  required: "비밀번호는 필수값 입니다.",
                })}
                status={getInputError("password")}
              />
            </div>
            <div>
              <Checkbox label={"아이디 저장"} />
            </div>

            <Button
              disabled={!watch("email") && !watch("password")}
              type="submit"
              form={"loginForm"}
            >
              로그인
            </Button>

            <Link href="/signup" className="text-sm font-medium text-brand-400">
              <Button variant="outline">회원가입</Button>
            </Link>

            {/* 링크 섹션 */}
            <div className="flex w-full items-center justify-center gap-3">
              <Link
                href="/find-email"
                className="text-sm font-medium text-[#6e6e6e]"
              >
                이메일 찾기
              </Link>

              <hr className="h-3 w-[1px] bg-[#e7e7e7]" />

              <Link
                href="/find-password"
                className="text-sm font-medium text-[#6e6e6e]"
              >
                비밀번호 재설정
              </Link>
            </div>
          </section>
          <Modal
            open={open}
            onOpenChange={setOpen}
            primaryButton={<Button>확인</Button>}
          >
            <p>
              이메일(아이디) 또는 비밀번호를
              <br />
              확인해주세요.
            </p>
          </Modal>
        </article>
      </form>
    </div>
  );
};

export default LoginPage;
