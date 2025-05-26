import React, { useState } from "react";
import { Button, Card, Input, Select, Text, Toggle } from "@repo/ui";
import { METRIC_ENUM } from "@repo/api/@types/metric.ts";

// Mock 데이터 타입 정의
interface AlertSetting {
  id: string;
  name: string;
  type: METRIC_ENUM;
  threshold: number;
  unit: string;
  isEnabled: boolean;
  condition: "above" | "below";
}

// Mock 초기 데이터
const initialAlertSettings: AlertSetting[] = [
  {
    id: "1",
    name: "온도 상한 알림",
    type: METRIC_ENUM.TEMPERATURE,
    threshold: 26,
    unit: "도",
    isEnabled: true,
    condition: "above",
  },
  {
    id: "2",
    name: "습도 하한 알림",
    type: METRIC_ENUM.HUMIDITY,
    threshold: 45,
    unit: "%",
    isEnabled: true,
    condition: "above",
  },
  {
    id: "3",
    name: "공기질 하한 알림",
    type: METRIC_ENUM.DUST,
    threshold: 15,
    unit: "μm",
    isEnabled: true,
    condition: "above",
  },
  {
    id: "4",
    name: "소음 상한 알림",
    type: METRIC_ENUM.NOISE,
    threshold: 120,
    unit: "dB",
    isEnabled: true,
    condition: "above",
  },
];

// 알림 타입별 옵션
const alertTypeOptions = [
  { label: "온도", value: METRIC_ENUM.TEMPERATURE },
  { label: "습도", value: METRIC_ENUM.HUMIDITY },
  { label: "공기질", value: METRIC_ENUM.DUST },
  { label: "소음", value: METRIC_ENUM.NOISE },
];

const conditionOptions = [
  { label: "상한", value: "above" },
  { label: "하한", value: "below" },
];

// 알림 타입별 단위 매핑
const unitMapping = {
  TEMPERATURE: "도",
  HUMIDITY: "%",
  DUST: "μm",
  NOISE: "dB",
};

const AlertManageTab = () => {
  const [alertSettings, setAlertSettings] =
    useState<AlertSetting[]>(initialAlertSettings);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<AlertSetting | null>(null);

  // 폼 상태
  const [formData, setFormData] = useState({
    name: "",
    type: METRIC_ENUM.TEMPERATURE,
    threshold: 0,
    condition: "above" as AlertSetting["condition"],
  });

  // 폼 초기화
  const resetForm = () => {
    setFormData({
      name: "",
      type: METRIC_ENUM.TEMPERATURE,
      threshold: 0,
      condition: "above",
    });
    setEditingItem(null);
  };

  // 추가 버튼 클릭
  const handleAddClick = () => {
    resetForm();
    setIsFormVisible(true);
  };

  // 수정 버튼 클릭
  const handleEditClick = (item: AlertSetting) => {
    setFormData({
      name: item.name,
      type: item.type,
      threshold: item.threshold,
      condition: item.condition,
    });
    setEditingItem(item);
    setIsFormVisible(true);
  };

  // 토글 변경
  const handleToggleChange = (id: string, enabled: boolean) => {
    setAlertSettings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isEnabled: enabled } : item,
      ),
    );
  };

  // 폼 저장
  const handleSave = () => {
    if (editingItem) {
      // 수정
      setAlertSettings((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: formData.name,
                type: formData.type,
                threshold: formData.threshold,
                condition: formData.condition,
                unit: unitMapping[formData.type],
              }
            : item,
        ),
      );
    } else {
      // 추가
      const newItem: AlertSetting = {
        id: Date.now().toString(),
        name: formData.name,
        type: formData.type,
        threshold: formData.threshold,
        condition: formData.condition,
        unit: unitMapping[formData.type],
        isEnabled: true,
      };
      setAlertSettings((prev) => [...prev, newItem]);
    }

    setIsFormVisible(false);
    resetForm();
  };

  // 취소
  const handleCancel = () => {
    setIsFormVisible(false);
    resetForm();
  };

  return (
    <div className="flex h-full gap-6 p-6">
      {/* 좌측 폼 영역 */}
      <div className={isFormVisible ? "flex-1" : "w-full"}>
        <Card className="p-6 h-full">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                알림 설정
              </Text>
            </div>
            <div>
              <Button
                onClick={handleAddClick}
                variant="ghost"
                size="sm"
                className={"text-blue-500"}
              >
                추가
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {alertSettings.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <Text variant="label" className={"font-medium"}>
                    {item.name}
                  </Text>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <Text variant={"label"}>
                      {item.condition === "above" ? "상한" : "하한"}{" "}
                      {item.threshold}
                      {item.unit}
                    </Text>
                  </div>

                  <Text
                    variant={"secondary"}
                    className={"cursor-pointer"}
                    bold
                    onClick={() => handleEditClick(item)}
                  >
                    수정
                  </Text>

                  <Toggle
                    checked={item.isEnabled}
                    onCheckedChange={(checked) =>
                      handleToggleChange(item.id, checked)
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          {alertSettings.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Text>설정된 알림이 없습니다.</Text>
              <Text size="sm" className="mt-2">
                추가 버튼을 눌러 새로운 알림을 설정해보세요.
              </Text>
            </div>
          )}
        </Card>
      </div>

      {/* 우측 목록 영역 */}
      {isFormVisible && (
        <div className="w-1/3">
          <Card className="p-6 h-full">
            <div className="flex justify-between items-center mb-6">
              <Text variant="label" size="lg">
                {editingItem ? "알림 수정" : "알림 추가"}
              </Text>
            </div>

            <div className="space-y-4">
              <div>
                <Text size="sm" className="text-gray-600 mb-2">
                  알림 이름
                </Text>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="알림 이름을 입력하세요"
                />
              </div>

              <div>
                <Text size="sm" className="text-gray-600 mb-2">
                  알림타입
                </Text>
                <Select
                  options={alertTypeOptions}
                  value={formData.type}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      type: value as AlertSetting["type"],
                    }))
                  }
                  placeholder="온도"
                />
              </div>

              <div>
                <Text size="sm" className="text-gray-600 mb-2">
                  임계치
                </Text>
                <Input
                  type="number"
                  value={formData.threshold}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      threshold: Number(e.target.value),
                    }))
                  }
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="30"
                />
              </div>

              <div>
                <Text size="sm" className="text-gray-600 mb-2">
                  임계타입
                </Text>
                <Select
                  options={conditionOptions}
                  value={formData.condition}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      condition: value as AlertSetting["condition"],
                    }))
                  }
                  placeholder="상한"
                />
              </div>

              {editingItem && (
                <div className={"py-2"}>
                  <Text
                    variant={"default"}
                    className={"cursor-pointer text-danger-500"}
                  >
                    삭제하기
                  </Text>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={handleSave}
                  className="flex-1"
                  disabled={!formData.name || !formData.threshold}
                >
                  {editingItem ? "수정하기" : "생성하기"}
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="secondary"
                  className="flex-1"
                >
                  취소하기
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AlertManageTab;
