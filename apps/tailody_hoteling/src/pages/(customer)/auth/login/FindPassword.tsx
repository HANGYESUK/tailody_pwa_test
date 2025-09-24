import React, { useEffect } from "react";
import useHeader from "@/hook/useHeader.ts";
import { Button, Text } from "@repo/ui";
import { useNavigate } from "react-router-dom";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";

const CustomerFindPassword = () => {
  const navigate = useNavigate();

  const { hideBottomNavbar } = useBottomNavStore();

  useHeader({
    title: "비밀번호 찾기",
    showBack: false,
  });

  useEffect(() => {
    hideBottomNavbar();
  }, []);

  return (
    <article className="flex h-full flex-col justify-between">
      <section className="flex-1">
        <div className="space-y-3 flex flex-col justify-start items-start">
          <div className={"w-full text-left"}>
            <Text variant={"secondary"} className="text-sm">
              {`비밀번호 찾기 및 재설정은 개인정보를 위해 관리자에게
              문의해주세요.`}
            </Text>
          </div>
          <div>
            <a
              href="tel:01000000000"
              className="text-lg font-bold border-blue-500 border-b-2"
            >
              <Text className="text-lg font-bold text-blue-500 ">
                전화하기: 010-0000-0000
              </Text>
            </a>
          </div>
        </div>
      </section>

      <Button size={"lg"} onClick={() => navigate("/customer/login")}>
        로그인 하러가기
      </Button>
    </article>
  );
};

export default CustomerFindPassword;
