import { Link, useNavigate } from "react-router-dom";
import { useToggle } from "react-use";
import {
  Button,
  Checkbox,
  Input,
  Modal,
  PasswordInput,
  Text,
  toastMessage,
  LoadingComponent,
} from "@repo/ui";
import { useForm } from "react-hook-form";
import postLogin, { PostLoginPayload } from "@/api/auth/postLogin";
import { useInputError } from "@/hook/useInputError";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";

interface LoginFormType extends PostLoginPayload {
  isSavedId: boolean;
}

const LoginPage = () => {
  const [open, setOpen] = useToggle(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<LoginFormType>({
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
      isSavedId: false,
    },
  });

  const { getInputError } = useInputError<LoginFormType>({ formError: errors });

  const { mutateAsync: loginMutate, isPending } = useMutation({
    mutationFn: postLogin,
  });

  // 컴포넌트 마운트 시 저장된 이메일 불러오기
  useEffect(() => {
    const savedEmail = localStorage.getItem("userId");
    if (savedEmail) {
      setValue("email", savedEmail);
      setValue("isSavedId", true);
    }
  }, [setValue]);

  // 아이디 저장 체크박스 처리 함수
  const handleSaveEmail = (isChecked: boolean, email: string) => {
    if (isChecked) {
      localStorage.setItem("userId", email);
    } else {
      localStorage.removeItem("userId");
    }
  };

  console.log("isSavedId", watch("isSavedId"));

  const onSubmit = async (data: LoginFormType) => {
    try {
      const response = await loginMutate({
        email: data.email,
        password: data.password,
      });

      console.log("data.isSavedId", data.isSavedId);

      // 로그인 성공 후 아이디 저장 처리
      handleSaveEmail(data.isSavedId, data.email);

      if (response.success && response?.data) {
        toastMessage({ message: "로그인 성공!" });
        navigate("/home");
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

  return (
    <div>
      {isPending && (
        <LoadingComponent color={"primary"} fullScreen={true} size={"lg"} />
      )}
      <form id="loginForm" noValidate onSubmit={handleSubmit(onSubmit)}>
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
                onChange={(e) => {
                  setValue("email", e.target.value);
                }}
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
                onChange={(e) => {
                  setValue("password", e.target.value);
                }}
                status={getInputError("password")}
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

            <Button
              disabled={!isValid || isPending}
              type="submit"
              isProgressing={isPending}
              form={"loginForm"}
            >
              로그인
            </Button>

            <Link to="/signup" className="text-sm font-medium text-brand-400">
              <Button variant="outline">회원가입</Button>
            </Link>

            {/* 링크 섹션 */}
            <div className="flex w-full items-center justify-center gap-3">
              <Link
                to="/find-email"
                className="text-sm font-medium text-[#6e6e6e]"
              >
                이메일 찾기
              </Link>

              <hr className="h-3 w-[1px] bg-[#e7e7e7]" />

              <Link
                to="/find-password"
                className="text-sm font-medium text-[#6e6e6e]"
              >
                비밀번호 찾기
              </Link>
            </div>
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
