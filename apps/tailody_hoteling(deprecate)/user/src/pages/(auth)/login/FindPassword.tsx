import React from "react";
import useHeader from "@/hook/useHeader.ts";
import { Button, Text } from "@repo/ui";
import { useNavigate } from "react-router-dom";

const FindPassword = () => {
  const navigate = useNavigate();

  useHeader({
    title: "비밀번호 찾기",
    showBack: false,
  });

  return (
    <article className="flex h-full flex-col justify-between">
      <section className="flex-1">
        <div className="space-y-3 flex flex-col justify-start items-start">
          <div className={"w-full"}>
            <Text variant={"secondary"} className="text-sm">
              {`비밀번호 찾기 및 재설정은 개인정보를 위해 관리자에게
              문의해주세요.`}
            </Text>
          </div>
          <div>
            <Text className="text-lg font-bold text-brand-500 ">
              전화하기: 010-0000-0000
            </Text>
          </div>
        </div>
      </section>

      <Button size={"lg"} onClick={() => navigate("/login")}>
        로그인 하러가기
      </Button>
    </article>
  );
};

export default FindPassword;
