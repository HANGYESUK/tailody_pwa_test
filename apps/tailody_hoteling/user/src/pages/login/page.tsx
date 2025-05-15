import { useToggle } from "react-use";
import { Button, Checkbox, Input, Modal, PasswordInput, Text } from "@repo/ui";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

interface LoginFormType {
  isSavedId: boolean;
  email: string;
  password: string;
}

const LoginPage = () => {
  const [open, setOpen] = useToggle(false);

  const { register, setValue } = useForm<LoginFormType>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      isSavedId: false,
    },
  });

  // 컴포넌트 마운트 시 저장된 이메일 불러오기
  useEffect(() => {
    const savedEmail = localStorage.getItem("userId");
    if (savedEmail) {
      setValue("email", savedEmail);
      setValue("isSavedId", true);
    }
  }, [setValue]);

  return (
    <div>
      <form id="loginForm" noValidate>
        <article className="h-full flex flex-1 flex-col items-center justify-center gap-10">
          {/* 로고 섹션 */}
          <img
            src="/images/logo.png"
            alt="logo"
            width={350}
            height={100}
            className="w-[350px] h-[100px] object-contain"
          />

          {/* 폼 섹션 */}
          <section className="w-full mt-6 flex flex-col gap-4 self-stretch text-start">
            <div className="flex-1 flex flex-col gap-2 self-stretch">
              <Text variant={"label"}>이메일(아이디)</Text>
              <Input
                placeholder="이메일(아이디)를 입력해 주세요"
                {...register("email", {
                  required: "아이디(이메일)은 필수값 입니다.",
                })}
              />
            </div>

            <div className="flex-1 flex flex-col gap-2 self-stretch">
              <Text variant={"label"}>비밀번호</Text>
              <PasswordInput
                placeholder="비밀번호를 입력해 주세요"
                {...register("password", {
                  required: "비밀번호는 필수값 입니다.",
                })}
              />
            </div>
            <Checkbox
              label={"아이디 저장"}
              {...register("isSavedId")}
              onCheckedChange={(checked) => {
                if (typeof checked === "boolean") {
                  setValue("isSavedId", checked);
                }
              }}
              defaultChecked={!!localStorage.getItem("userId")}
            />

            <Button type="submit" form={"loginForm"}>
              로그인
            </Button>
          </section>
          <Modal
            open={open}
            onOpenChange={setOpen}
            primaryButton={<Button onClick={() => setOpen(false)}>확인</Button>}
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
