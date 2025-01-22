"use client";

import React, { useState } from "react";
import { useToggle } from "react-use";
import { FiChevronRight } from "react-icons/fi";
import { useRouter } from "next/navigation";
import TermPage from "./TermPage";
import {
  Button,
  Checkbox,
  Drawer,
  Input,
  PasswordInput,
  toastMessage,
  Text,
  Modal,
} from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useForm } from "react-hook-form";
import postEmailVerify from "@/api/auth/postEmailVerify";
import postRegister, { PostRegisterPayload } from "@/api/auth/postRegister";
import { useInputError } from "@/hook/useInputError";

type SignupFormType = PostRegisterPayload & {
  passwordConfirm: string;
  phone: string;
};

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
  const router = useRouter();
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
    subTitle: selectedTerm ? "" : "회원가입",
    handleBack: () => (selectedTerm ? setSelectedTerm(null) : router.back()),
  });

  const {
    register,
    watch,
    getValues,
    setValue,
    formState: { errors, isValid },
    trigger,
    handleSubmit,
  } = useForm<SignupFormType>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      verificationCode: "",
      password: "",
      passwordConfirm: "",
      name: "",
    },
  });

  const { getInputError } = useInputError<SignupFormType>({
    formError: errors,
  });

  const handleEnterKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const handleVerificationRequest = async (e: React.MouseEvent) => {
    e.preventDefault();

    const isEmailValid = await trigger("email");
    if (!isEmailValid) return;

    setIsRequested(true);
    const data = await postEmailVerify({ email: getValues("email") });
    if (data.data?.message && data.data.message) {
      toastMessage({ message: data.message as string });
    }
  };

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
      const requiredChecked = TERMS.filter((term) => term.required).every(
        (term) => newState[term.type],
      );

      return {
        ...newState,
        allChecked: requiredChecked,
      };
    });
  };

  const isTermsValid = TERMS.filter((term) => term.required).every(
    (term) => termAgreements[term.type],
  );

  const handleSignUp = async (data: PostRegisterPayload) => {
    const result = await postRegister({ ...data });

    console.log("result", result);

    if (result.success) {
      router.push("/signup_complete");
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
      <article className="flex flex-1 flex-col items-center justify-between">
        <section className="flex flex-col gap-6 self-stretch">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이메일(아이디)</Text>
                  <Input
                    placeholder="이메일(아이디)를 입력해 주세요"
                    onKeyPress={handleEnterKeyPress}
                    {...register("email", {
                      required: true,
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
                    status={getInputError("email")}
                  />
                </div>
                <Button
                  type="button"
                  onClick={handleVerificationRequest}
                  disabled={!watch("email")}
                  className="h-12 w-[100px]"
                >
                  인증요청
                </Button>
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
            />
          </div>
        </section>

        <div className="fixed bottom-0 mb-4 px-4 w-full bg-white">
          <Button
            onClick={(e) => {
              e.preventDefault();
              setTermsDrawer(true);
            }}
            disabled={!isValid}
            className="w-full"
            type="button"
          >
            다음
          </Button>
        </div>

        <Drawer
          open={termsDrawer}
          onOpenChange={setTermsDrawer}
          className="px-4 py-6"
        >
          <section className="space-y-10">
            <section className="flex flex-col gap-3 self-stretch">
              <div className="flex items-center justify-start gap-2 self-stretch rounded-lg bg-[#f4f4f4] px-3 py-2">
                <Checkbox
                  label="약관 전체 동의"
                  checked={getValues("agreeTerms")}
                  onCheckedChange={handleAllCheck}
                />
              </div>

              <ul className="flex flex-col items-start justify-start gap-3 self-stretch px-3">
                {TERMS.map(({ type, label, required }) => (
                  <li
                    key={type}
                    className="flex items-center justify-between gap-2 self-stretch"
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
                    <FiChevronRight
                      className="h-5 w-5 cursor-pointer text-neutral-200"
                      onClick={() => setSelectedTerm(type)}
                    />
                  </li>
                ))}
              </ul>
            </section>

            <Button form="signupForm" disabled={!isTermsValid} type="submit">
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
