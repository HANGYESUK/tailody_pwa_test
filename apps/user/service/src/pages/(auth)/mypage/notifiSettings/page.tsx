import * as React from "react";
import { useEffect, useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Card, CardContent, Text, Toggle } from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import getNotifiSettings from "@/api/auth/getNotifiSettings.ts";
import { Loader2 } from "lucide-react";
import patchNotifiSettings from "@/api/auth/patchNotifiSettings.ts";

const sectionClass = "self-stretch w-full py-2 flex flex-col gap-4 mb-4";

const NotificationSettingsPage = () => {
  const navigate = useNavigate();

  const [nightNotification, setNightNotification] = useState(false);
  const [pushNotification, setPushNotification] = useState(false);
  const [pendingType, setPendingType] = useState<"none" | "push" | "night">(
    "none",
  );

  // 헤더 설정
  useHeaderUpdate({
    title: "시스템 알림 설정",
    showBack: true,
    handleBack: () => {
      console.log("뒤로가기");
      navigate("/mypage", { replace: true });
    },
  });

  const {
    data: notifiList,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["getNotifiSettings"],
    queryFn: getNotifiSettings,
  });

  const { mutateAsync: updateNotification, isPending: isNotifiChangePending } =
    useMutation({
      mutationFn: patchNotifiSettings,
      onSuccess: () => {
        setPendingType("none");
        refetch();
      },
      onError: () => {
        setPendingType("none");
      },
    });

  const handleToggle = async (toggleType: "push" | "night") => {
    setPendingType(toggleType);
    switch (toggleType) {
      case "push":
        await updateNotification({
          bodyParams: {
            pushNotificationEnabled: !pushNotification,
          },
        });
        break;
      case "night":
        await updateNotification({
          bodyParams: {
            nightNotificationEnabled: !nightNotification,
          },
        });
    }
  };

  // 하단 네비게이션 표시 안함
  useBottomNavUpdate({ isShow: false });

  useEffect(() => {
    if (notifiList?.success && !!notifiList.data) {
      setNightNotification(notifiList.data.nightNotificationEnabled);
      setPushNotification(notifiList.data.pushNotificationEnabled);
    }
  }, [notifiList]);

  return (
    <article className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="py-6">
          <div className="flex flex-col items-start justify-start gap-6">
            {/* 알림설정 섹션 */}
            <section className={sectionClass}>
              <Text className="text-lg font-bold mb-2">알림설정</Text>
              <div className="flex flex-col gap-3">
                <NotificationToggleCard
                  title="푸시알림"
                  isEnabled={pushNotification}
                  onToggle={() => handleToggle("push")}
                  isLoading={isLoading}
                  isPending={isNotifiChangePending && pendingType === "push"}
                />
                <NotificationToggleCard
                  title="야간수신 동의"
                  isEnabled={nightNotification}
                  onToggle={() => handleToggle("night")}
                  isLoading={isLoading}
                  isPending={isNotifiChangePending && pendingType === "night"}
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
};

// 알림 토글 카드 컴포넌트
interface NotificationToggleCardProps {
  title: string;
  isEnabled: boolean;
  onToggle: () => void;
  isLoading: boolean;
  isPending: boolean;
}

const NotificationToggleCard = ({
  title,
  isEnabled,
  onToggle,
  isLoading,
  isPending,
}: NotificationToggleCardProps) => {
  return (
    <Card
      className="w-full border border-neutral-100 rounded-xl overflow-hidden"
      isLoading={isLoading}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <Text className="text-base text-neutral-800">{title}</Text>
          {isPending ? (
            <div className="w-10 h-5 flex items-center justify-center">
              <Loader2 size={42} className={`animate-spin`} />
            </div>
          ) : (
            <Toggle checked={isEnabled} onCheckedChange={onToggle} />
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationSettingsPage;
