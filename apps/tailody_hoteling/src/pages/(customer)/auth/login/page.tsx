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
import { postPhoneLogin } from "@repo/api";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import useHeader from "@/hook/useHeader.ts";
import { Loader2 } from "lucide-react";

interface LoginFormType {
  isSavedId: boolean;
  phoneNumber: string;
  password: string;
}

const CustomerLoginPage = () => {
  const [open, setOpen] = useToggle(false);

  const { updateHeaderShow } = useHeader();

  useEffect(() => {
    updateHeaderShow(false);
  }, []);

  const navigate = useNavigate();

  const { register, setValue, handleSubmit } = useForm<LoginFormType>({
    mode: "onChange",
    defaultValues: {
      phoneNumber: "",
      password: "",
      isSavedId: false,
    },
  });

  const { mutateAsync: loginMutate, isPending } = useMutation({
    mutationFn: postPhoneLogin,
  });

  const onSubmit = async (data: LoginFormType) => {
    try {
      const response = await loginMutate({
        bodyParams: { phone: data.phoneNumber, password: data.password },
      });

      if (response.success && response?.data) {
        toastMessage({ message: "로그인 성공!" });
        localStorage.setItem("id", response.data.id);
        navigate("/customer/home");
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
    const phoneNumber = localStorage.getItem("phoneNumber");
    if (phoneNumber) {
      setValue("phoneNumber", phoneNumber);
      setValue("isSavedId", true);
    }
  }, [setValue]);

  return (
    <div className={"px-6 customer-theme"}>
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
          <section className="min-w-[775px] w-full mt-6 flex flex-col gap-4 self-stretch text-start">
            <div className="flex-1 flex flex-col gap-2 self-stretch">
              <Text variant={"label"}>연락처</Text>
              <Input
                placeholder="연락처를 입력해 주세요"
                {...register("phoneNumber", {
                  required: "연락처는 필수값 입니다.",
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
            {/*<Checkbox*/}
            {/*  label={"아이디 저장"}*/}
            {/*  {...register("isSavedId")}*/}
            {/*  onCheckedChange={(checked) => {*/}
            {/*    if (typeof checked === "boolean") {*/}
            {/*      setValue("isSavedId", checked);*/}
            {/*    }*/}
            {/*  }}*/}
            {/*  defaultChecked={!!localStorage.getItem("userId")}*/}
            {/*/>*/}

            <Button
              size={"lg"}
              type="submit"
              form={"loginForm"}
              isLoading={isPending}
            >
              {isPending ? <Loader2 className={"animate-spin"} /> : "로그인"}
            </Button>

            <Button
              size={"lg"}
              variant={"outline"}
              onClick={() => navigate("/customer/auth/signup")}
              isLoading={isPending}
            >
              회원가입
            </Button>

            {/* 링크 섹션 */}
            <div className="flex w-full items-center justify-center gap-3">
              <Link
                to="/customer/find-password"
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
              연락처 또는 비밀번호를
              <br />
              확인해주세요.
            </p>
          </Modal>
        </article>
      </form>
    </div>
  );
};

export default CustomerLoginPage;
