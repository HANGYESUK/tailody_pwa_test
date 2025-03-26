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
} from "@repo/ui";
import { useForm } from "react-hook-form";
import postLogin, { PostLoginPayload } from "@/api/auth/postLogin";
import { useInputError } from "@/hook/useInputError";
import { useMutation } from "@tanstack/react-query";

type LoginFormType = PostLoginPayload;

const LoginPage = () => {
  const [open, setOpen] = useToggle(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<LoginFormType>({
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { getInputError } = useInputError<LoginFormType>({ formError: errors });

  const { mutateAsync: loginMutate, isPending } = useMutation({
    mutationFn: postLogin,
  });

  const onSubmit = async (data: LoginFormType) => {
    const response = await loginMutate({ ...data });

    if (response.success && response?.data) {
      toastMessage({ message: "로그인 성공!" });
      localStorage.setItem("userId", response?.data?.email);
      navigate("/home");
    } else {
      toastMessage({
        message: "로그인 중 오류가 발생했습니다.",
        type: "error",
      });
    }
  };

  return (
    <div>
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
            <div>
              <Checkbox label={"아이디 저장"} />
            </div>

            <Button
              disabled={!isValid || isPending}
              type="submit"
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
