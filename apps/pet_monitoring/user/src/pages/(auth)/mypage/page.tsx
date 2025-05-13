import * as React from "react";
import { useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Button, Card, CardContent, Select, Text } from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import postLogout from "@/api/auth/postLogout.ts";

const sectionClass =
  "self-stretch w-full py-2 flex flex-col gap-2 border-neutral-100";

const MyPage = () => {
  const navigate = useNavigate();

  // 헤더 설정
  useHeaderUpdate({
    title: "마이페이지",
    showBack: false,
  });

  const { mutateAsync: logout } = useMutation({
    mutationFn: postLogout,
    onSuccess: () => {
      logoutHandler();
    },
  });

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    window.location.href = "/login";
  };

  // 하단 네비게이션 표시
  useBottomNavUpdate({ isShow: true });

  // 언어 선택 상태
  const [language, setLanguage] = useState("Ko");

  // 메뉴 아이템 클릭 핸들러
  const handleMenuClick = (path: string) => {
    navigate(path);
  };

  // 메뉴 아이템 클릭 핸들러
  const handleLogCheked = () => {
    //@ts-ignore
    window?.ReactNativeWebView?.postMessage(
      JSON.stringify({
        type: "APP_LOG",
        data: {
          message: `go (app-log)`,
        },
      }),
    );
  };

  const options = [
    {
      label: "Ko",
      value: "Ko",
    },
    {
      label: "En",
      value: "En",
    },
    {
      label: "Ja",
      value: "Ja",
    },
    {
      label: "Zh",
      value: "Zh",
    },
  ];

  return (
    <article className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="py-6">
          <div className="flex flex-col items-start justify-start gap-6">
            {/* 사용자 정보 섹션 */}
            <section className={sectionClass}>
              <Text className="text-lg font-bold mb-2">사용자 정보</Text>
              <MenuCard
                title="상세보기"
                onClick={() => handleMenuClick("/mypage/users-setting")}
              />
            </section>

            {/* 시스템 알림 섹션 */}
            <section className={sectionClass}>
              <Text className="text-lg font-bold mb-2">시스템 알림</Text>
              <MenuCard
                title="설정"
                onClick={() => handleMenuClick("/mypage/notifi-setting")}
              />
            </section>

            {/*TODO 앱 업데이트시 오픈 예정 25.03.28*/}
            {/* 로그 확인 섹션 */}
            {/*<section className={sectionClass}>*/}
            {/*  <Text className="text-lg font-bold mb-2">앱 로그</Text>*/}
            {/*  <MenuCard title="확인하기" onClick={() => handleLogCheked()} />*/}
            {/*</section>*/}

            {/*TODO 다국어 추가시 오픈 예정 25.03.28*/}
            {/* 언어 섹션 */}
            {/*<section className={sectionClass}>*/}
            {/*  <Text className="text-lg font-bold mb-2">언어</Text>*/}
            {/*  <div className="w-full py-2">*/}
            {/*    <Select*/}
            {/*      value={language}*/}
            {/*      onValueChange={(value) => setLanguage(value)}*/}
            {/*      options={options}*/}
            {/*    />*/}
            {/*  </div>*/}
            {/*</section>*/}
          </div>
          <Button
            variant="outline"
            className="w-full mt-2 border-red-500 text-red-500 rounded-xl py-3"
            onClick={async () => await logout()}
          >
            로그아웃
          </Button>
        </div>
      </div>
    </article>
  );
};

// 메뉴 카드 컴포넌트
interface MenuCardProps {
  title: string;
  onClick: () => void;
}

const MenuCard = ({ title, onClick }: MenuCardProps) => {
  return (
    <Card
      className="w-full cursor-pointer bg-white border-none shadow-none"
      onClick={onClick}
    >
      <CardContent className="p-3">
        <div className="flex items-center justify-between">
          <Text className="text-base text-neutral-800">{title}</Text>
          <ChevronRight className="h-5 w-5 text-neutral-400" />
        </div>
      </CardContent>
    </Card>
  );
};

export default MyPage;
