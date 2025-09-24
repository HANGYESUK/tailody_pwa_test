import React from "react";
import { Button, Text, Card, Drawer, Badge } from "@repo/ui";

interface ScheduleStatusInfoDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ScheduleStatusInfoDrawer: React.FC<ScheduleStatusInfoDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const statusInfoList = [
    {
      title: "예약대기",
      badge: "매니저 확인중",
      description:
        "고객님의 요청한 예약에 대한 매니저의 승인을 기다리는 중입니다.",
      badgeColor: "bg-gray-50 text-gray-500",
    },
    {
      title: "예약확정",
      badge: "내 응답 대기중",
      description:
        "매니저가 승인한 예약에 대한 고객의 승인을 기다리는 중입니다.",
      badgeColor: "bg-gray-50 text-gray-500",
    },
    {
      title: "예약확정",
      badge: "예약확정",
      description: "정식의 예약이 확정되어 고객의 방문을 기다리는 중입니다.",
      badgeColor: "bg-blue-50 text-blue-600",
    },
    {
      title: "예약취소",
      badge: "거절됨",
      description: "매니저가 승인 등 특정 사유로 인하여 거절된 상태 입니다.",
      badgeColor: "bg-danger-50 text-danger-600",
    },
    {
      title: "예약취소",
      badge: "취소됨",
      description: "예약이 취소된 상태 입니다.",
      badgeColor: "bg-danger-50 text-danger-600",
    },
  ];

  return (
    <Drawer
      open={isOpen}
      onOpenChange={onClose}
      title="예약상태 정보"
      className="h-auto theme"
      style={{ height: "auto" }}
    >
      <div className="flex flex-col h-full">
        {/* 제목 영역 */}
        <div className="pt-6 pb-4">
          <Text variant="label" size="xl" className="text-center">
            예약상태 정보
          </Text>
        </div>

        {/* 상태 정보 리스트 */}
        <div className="flex-1 pb-6 space-y-4">
          {statusInfoList.map((item, index) => (
            <Card className={"p-4"}>
              <div className="flex items-center justify-start gap-2 mb-2">
                <Text className="font-semibold text-gray-900">
                  {item.title}
                </Text>
                <Badge className={`${item.badgeColor}`}>{item.badge}</Badge>
              </div>
              <Text size={"xs"} className="text-gray-600 leading-relaxed">
                {item.description}
              </Text>
            </Card>
          ))}
        </div>
        {/* 확인 버튼 */}
        <Button
          onClick={onClose}
          size={"lg"}
          className={"bg-orange-500 "}
          aria-label="예약상태 정보 확인 완료"
        >
          확인
        </Button>
      </div>
    </Drawer>
  );
};

export default ScheduleStatusInfoDrawer;
