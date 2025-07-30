import { useToggle } from "react-use";
import {
  Button,
  Input,
  Modal,
  PasswordInput,
  Text,
  toastMessage,
} from "@repo/ui";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { postEmailLogin } from "@repo/api";
import { useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import { Loader2 } from "lucide-react";

interface LoginFormType {
  isSavedId: boolean;
  email: string;
  password: string;
}

const ManagerLoginPage = () => {
  const [open, setOpen] = useToggle(false);

  const navigate = useNavigate();

  const { register, handleSubmit, setValue } = useForm<LoginFormType>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      isSavedId: false,
    },
  });

  const { updateHeaderShow } = useHeader();

  useEffect(() => {
    updateHeaderShow(false);
  }, []);

  const { mutateAsync: loginMutate, isPending } = useMutation({
    mutationFn: postEmailLogin,
  });

  const onSubmit = async (data: LoginFormType) => {
    try {
      const response = await loginMutate({
        bodyParams: { email: data.email, password: data.password },
      });

      if (response.success && response?.data) {
        localStorage.setItem("id", response.data.id);
        toastMessage({ message: "로그인 성공!" });
        navigate("/manager/home");
      } else {
        setOpen(true); // 로그인 실패 모달 표시
      }
    } catch (error) {
      console.error("Login error:", error);
      toastMessage({
        message: "로그인 중 오류가 발생했습니다.",
        type: "error",
      });
    }
  };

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
      <form id="loginForm" noValidate onSubmit={handleSubmit(onSubmit)}>
        <article className="h-full flex flex-1 flex-col items-center justify-center gap-10 px-4">
          {/* 로고 섹션 */}
          <div className={"flex justify-center items-center mb-4"}>
            <img
              src="/images/logo_big.png"
              alt="logo"
              width={150}
              height={50}
              className="w-[150px] h-[50px] object-contain"
            />
            <Text variant={"label"}>Manager</Text>
          </div>

          {/* 폼 섹션 */}
          <section className="max-w-[375px] w-full mt-6 flex flex-col gap-4 self-stretch text-start">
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

            <Button type="submit" form={"loginForm"} disabled={isPending}>
              {isPending ? <Loader2 className={"animate-spin"} /> : "로그인"}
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

export default ManagerLoginPage;
