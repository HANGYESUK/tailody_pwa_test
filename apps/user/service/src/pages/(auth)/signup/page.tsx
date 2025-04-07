import React, { useMemo, useState } from "react";
import { useToggle } from "react-use";
import { FiChevronRight } from "react-icons/fi";
import TermPage from "./TermPage";
import {
  Button,
  Checkbox,
  Drawer,
  Input,
  LoadingComponent,
  Modal,
  PasswordInput,
  Text,
  toastMessage,
} from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useForm } from "react-hook-form";
import postEmailVerify from "@/api/auth/postEmailVerify";
import { useInputError } from "@/hook/useInputError";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import postRegisterUser from "@/api/auth/postRegisterUser.ts";

interface SignupForm {
  phone: string;
  email: string;
  verificationCode: string;
  password: string;
  passwordConfirm: string;
  name: string;
  agreeTerms: boolean;
}

interface TermType {
  type: "terms" | "privacy";
  label: string;
  required: boolean;
}

const TERMS: TermType[] = [
  { type: "terms", label: "서비스 이용약관", required: true },
  { type: "privacy", label: "개인정보 수집 및 이용 동의", required: true },
];

export default function SignUpPage() {
  const navigate = useNavigate();
  const [selectedTerm, setSelectedTerm] = useState<TermType["type"] | null>(
    null,
  );

  const [isRequested, setIsRequested] = useState(false);
  const [termsDrawer, setTermsDrawer] = useToggle(false);
  const [termAgreements, setTermAgreements] = useState({
    allChecked: false,
    terms: false,
    privacy: false,
  });

  const [signupError, setSignupError] = useState<string>("");

  useHeaderUpdate({
    showBack: true,
    title: selectedTerm ? "" : "회원가입",
    handleBack: () => (selectedTerm ? setSelectedTerm(null) : navigate(-1)),
  });

  const {
    register,
    watch,
    getValues,
    setValue,
    formState: { errors, isValid },
    trigger,
    handleSubmit,
  } = useForm<SignupForm>({
    mode: "all",
    defaultValues: {
      email: "",
      verificationCode: "",
      password: "",
      passwordConfirm: "",
      name: "",
      agreeTerms: false,
    },
  });

  const { getInputError } = useInputError<SignupForm>({
    formError: errors,
  });

  const { mutateAsync: emailVerify, isPending } = useMutation({
    mutationFn: (email: string) => postEmailVerify({ bodyParams: { email } }),
  });

  const handleEnterKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const isVerifiDisabled = useMemo(() => {
    return !watch("email") || isPending;
  }, [getValues("email"), isPending]);

  const handleVerificationRequest = async (e: React.MouseEvent) => {
    e.preventDefault();

    const isEmailValid = await trigger("email");
    if (!isEmailValid) return;

    setIsRequested(true);
    const data = await emailVerify(getValues("email"));
    if (data?.message && data.message) {
      toastMessage({ message: data.message as string });
    }
  };

  const { mutateAsync: postSignup, isPending: isSignupPending } = useMutation({
    mutationFn: postRegisterUser,
  });

  const handleAllCheck = (checked: boolean) => {
    setTermAgreements({
      allChecked: checked,
      terms: checked,
      privacy: checked,
    });
    setValue("agreeTerms", checked);
  };

  const handleSingleCheck = (type: TermType["type"], checked: boolean) => {
    setTermAgreements((prev) => {
      const newState = { ...prev, [type]: checked };
      // 모든 필수 약관이 체크되었는지 확인
      const allRequiredChecked = TERMS.filter((term) => term.required).every(
        (term) => newState[term.type],
      );

      // agreeTerms 값도 업데이트
      setValue("agreeTerms", allRequiredChecked);

      return {
        ...newState,
        allChecked: allRequiredChecked,
      };
    });
  };

  const isTermsValid = TERMS.filter((term) => term.required).every(
    (term) => termAgreements[term.type],
  );

  const handleSignUp = async (data: SignupForm) => {
    const result = await postSignup({ bodyParams: { ...data } });

    if (result.success) {
      navigate("/signup_complete");
    } else if (result.error) {
      // API 응답이 success: false인 경우 message를 에러로 설정
      setSignupError(result.error);
    }
  };

  if (selectedTerm) {
    return <TermPage type={selectedTerm} />;
  }

  const PASSWORD_PATTERN = {
    hasUpperCase: /[A-Z]/,
    hasLowerCase: /[a-z]/,
    hasNumber: /[0-9]/,
    hasSpecialChar: /[!@#$%^&*]/,
    noKorean: /[ㄱ-ㅎㅏ-ㅣ가-힣]/,
  };

  return (
    <form id="signupForm" onSubmit={handleSubmit(handleSignUp)}>
      {isSignupPending && <LoadingComponent fullScreen={true} />}
      <article className="flex flex-1 flex-col items-center justify-between">
        <section className="w-full flex flex-col gap-6 self-stretch">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex flex-col items-end gap-2">
                <Text variant={"label"}>이메일(아이디)</Text>
                <div className="flex-1 flex gap-2 self-stretch">
                  <Input
                    placeholder="이메일(아이디)를 입력해 주세요"
                    onKeyPress={handleEnterKeyPress}
                    {...register("email", {
                      required: "이메일은 필수 입력입니다.",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "올바른 이메일 형식이 아닙니다.",
                      },
                    })}
                    onChange={(e) => {
                      setValue("email", e.target.value);
                    }}
                    status={getInputError("email")}
                  />
                  <Button
                    type="button"
                    onClick={handleVerificationRequest}
                    disabled={isVerifiDisabled}
                    className="h-12 w-[100px]"
                    isProgressing={isPending}
                  >
                    인증요청
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex items-end gap-2">
              <Input
                {...register("verificationCode", {
                  required: "인증코드를 입력해주세요.",
                })}
                status={getInputError("verificationCode")}
                placeholder="인증번호를 입력해 주세요"
                disabled={!isRequested}
                onChange={(e) => {
                  setValue("verificationCode", e.target.value);
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 self-stretch">
            <Text variant={"label"}>비밀번호</Text>
            <PasswordInput
              {...register("password", {
                required: "비밀번호는 필수값 입니다",
                minLength: {
                  value: 8,
                  message: "비밀번호는 8자 이상이어야 합니다",
                },
                validate: {
                  hasUpperCase: (value) =>
                    PASSWORD_PATTERN.hasUpperCase.test(value) ||
                    "대문자를 포함해야 합니다",
                  hasLowerCase: (value) =>
                    PASSWORD_PATTERN.hasLowerCase.test(value) ||
                    "소문자를 포함해야 합니다",
                  hasNumber: (value) =>
                    PASSWORD_PATTERN.hasNumber.test(value) ||
                    "숫자를 포함해야 합니다",
                  hasSpecialChar: (value) =>
                    PASSWORD_PATTERN.hasSpecialChar.test(value) ||
                    "특수문자(!@#$%^&*)를 포함해야 합니다",
                  noKorean: (value) =>
                    !PASSWORD_PATTERN.noKorean.test(value) ||
                    "한글은 사용할 수 없습니다",
                },
              })}
              onChange={(e) => {
                setValue("password", e.target.value);
              }}
              status={getInputError("password")}
              placeholder="비밀번호를 입력해 주세요"
            />
          </div>

          <div className="flex flex-col gap-2 self-stretch">
            <Text variant={"label"}>비밀번호 확인</Text>
            <PasswordInput
              {...register("passwordConfirm", {
                required: "비밀번호 확인은 필수값 입니다.",
                validate: {
                  hasUpperCase: (value) =>
                    PASSWORD_PATTERN.hasUpperCase.test(value) ||
                    "대문자를 포함해야 합니다",
                  hasLowerCase: (value) =>
                    PASSWORD_PATTERN.hasLowerCase.test(value) ||
                    "소문자를 포함해야 합니다",
                  hasNumber: (value) =>
                    PASSWORD_PATTERN.hasNumber.test(value) ||
                    "숫자를 포함해야 합니다",
                  hasSpecialChar: (value) =>
                    PASSWORD_PATTERN.hasSpecialChar.test(value) ||
                    "특수문자(!@#$%^&*)를 포함해야 합니다",
                  noKorean: (value) =>
                    !PASSWORD_PATTERN.noKorean.test(value) ||
                    "한글은 사용할 수 없습니다",
                  matchPassword: (value) => {
                    const password = watch("password");
                    return password === value || "비밀번호가 일치하지 않습니다";
                  },
                },
              })}
              onChange={(e) => {
                setValue("passwordConfirm", e.target.value);
              }}
              status={getInputError("passwordConfirm")}
              placeholder="비밀번호를 다시 입력해 주세요"
            />
          </div>

          <div className="flex flex-col gap-2 self-stretch">
            <Text variant={"label"}>이름</Text>
            <Input
              {...register("name", {
                required: "이름은 필수값 입니다.",
              })}
              status={getInputError("name")}
              placeholder="이름을 입력해 주세요"
              onChange={(e) => {
                setValue("name", e.target.value);
              }}
            />
          </div>
        </section>

        <div className="fixed bottom-0 left-0 right-0 z-10 bg-white p-4 shadow-md">
          <Button
            onClick={(e) => {
              e.preventDefault();
              setTermsDrawer(true);
            }}
            // disabled={!isValid}
            className="w-full"
            type="button"
          >
            다음
          </Button>
        </div>

        <Drawer
          open={termsDrawer}
          onOpenChange={setTermsDrawer}
          className="rounded-xl px-6 py-8 shadow-lg max-h-[80vh]"
        >
          <section className="space-y-8">
            <header className="mb-4 mt-6">
              <Text variant="label" className="font-bold text-lg text-center">
                이용약관 동의
              </Text>
            </header>

            <section className="flex flex-col gap-4 self-stretch">
              <div className="flex items-center justify-start gap-2 self-stretch rounded-lg px-4 py-3">
                <Checkbox
                  label="약관 전체 동의"
                  checked={termAgreements.allChecked}
                  onCheckedChange={handleAllCheck}
                  className="font-medium"
                />
              </div>

              <ul className="flex flex-col items-start justify-start gap-4 self-stretch px-2">
                {TERMS.map(({ type, label, required }) => (
                  <li
                    key={type}
                    className="flex items-center justify-between gap-2 self-stretch pb-2"
                  >
                    <Checkbox
                      label={`${required ? "(필수)" : "(선택)"} ${label}`}
                      iconType="outline"
                      className="h-5 w-5"
                      checked={termAgreements[type]}
                      onCheckedChange={(checked: boolean) =>
                        handleSingleCheck(type, checked)
                      }
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedTerm(type)}
                      className="flex items-center text-gray-500 hover:text-gray-700"
                    >
                      <span className="text-sm mr-1">보기</span>
                      <FiChevronRight className="h-5 w-5" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <Button
              form="signupForm"
              disabled={!isTermsValid || isSignupPending}
              type="submit"
              className="w-full mb-4 mt-6"
            >
              회원 가입
            </Button>
          </section>
        </Drawer>

        <Modal
          open={!!signupError}
          onOpenChange={() => setSignupError("")}
          primaryButton={
            <Button onClick={() => setSignupError("")}>확인</Button>
          }
        >
          {signupError}
        </Modal>
      </article>
    </form>
  );
}
