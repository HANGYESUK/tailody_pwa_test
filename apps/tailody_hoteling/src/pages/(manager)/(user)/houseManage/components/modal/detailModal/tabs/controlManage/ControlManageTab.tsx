import React, { useState } from "react";
import { Card, Text, Toggle } from "@repo/ui";
import {
  CONTROL_ENUM,
  METRIC_ENUM,
  postControlNode,
  PostControlNodeBodyParams,
} from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { Loader, Loader2 } from "lucide-react";

// Mock 데이터 타입 정의
interface ControlSetting {
  id: string;
  name: string;
  type: CONTROL_ENUM;
}

// Mock 초기 데이터
const initialAlertSettings: ControlSetting[] = [
  {
    id: "1",
    name: "문 열기/닫기",
    type: CONTROL_ENUM.OPEN_DOOR,
  },
  {
    id: "2",
    name: "팬 ON/OFF",
    type: CONTROL_ENUM.ACTIVATE_FAN,
  },
  {
    id: "3",
    name: "LED ON/OFF",
    type: CONTROL_ENUM.ACTIVATE_LED,
  },
];

// 알림 타입별 단위 매핑
const unitMapping = {
  TEMPERATURE: "도",
  HUMIDITY: "%",
  DUST: "μm",
  NOISE: "dB",
};

export interface ControlManageTabProps {
  nodeId: number;
}

const ControlManageTab = ({ nodeId }: ControlManageTabProps) => {
  const [alertSettings, setAlertSettings] =
    useState<ControlSetting[]>(initialAlertSettings);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<ControlSetting | null>(null);

  const { mutateAsync: controlNode, isPending: isPostControlNodePending } =
    useMutation({
      mutationFn: (bodyParams: PostControlNodeBodyParams) =>
        postControlNode({ pathParams: { nodeId }, bodyParams: bodyParams }),
    });

  const handleToggleChange = async (
    controlType: CONTROL_ENUM,
    activeValue?: boolean | number,
  ) => {
    await controlNode({
      controlType: controlType,
      parameters: {
        value: activeValue,
      },
    });
  };

  // 폼 상태
  const [formData, setFormData] = useState({
    name: "",
    type: CONTROL_ENUM.OPEN_DOOR,
  });

  // 폼 초기화
  const resetForm = () => {
    setFormData({
      name: "",
      type: CONTROL_ENUM.OPEN_DOOR,
    });
  };

  // 수정 버튼 클릭
  const handleEditClick = (item: ControlSetting) => {
    setFormData({
      name: item.name,
      type: item.type,
    });
    setEditingItem(item);
    setIsFormVisible(true);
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
                하우스 제어
              </Text>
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
                  {/*TODO 추후 제어 상세설정 추가 예정 25.07.14 */}
                  {/*<div className="text-right">*/}
                  {/*  <Text variant={"label"}>*/}
                  {/*    목표 {item.threshold}*/}
                  {/*    {item.unit}*/}
                  {/*  </Text>*/}
                  {/*</div>*/}

                  {/*<Text*/}
                  {/*  variant={"secondary"}*/}
                  {/*  className={"cursor-pointer"}*/}
                  {/*  bold*/}
                  {/*  onClick={() => handleEditClick(item)}*/}
                  {/*>*/}
                  {/*  수정*/}
                  {/*</Text>*/}
                  {isPostControlNodePending ? (
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500 mb-4" />
                  ) : (
                    <Toggle
                      checked={false}
                      onCheckedChange={(checked) =>
                        handleToggleChange(CONTROL_ENUM.OPEN_DOOR, checked)
                      }
                      disabled={isPostControlNodePending}
                    />
                  )}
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

      {/*TODO 추후 제어 상세설정 추가 예정 25.07.14 */}
      {/* 우측 목록 영역 */}
      {/*{isFormVisible && (*/}
      {/*  <div className="w-1/3">*/}
      {/*    <Card className="p-6 h-full">*/}
      {/*      <div className="flex justify-between items-center mb-6">*/}
      {/*        <Text variant="label" size="lg">*/}
      {/*          {formData.name}*/}
      {/*        </Text>*/}
      {/*      </div>*/}

      {/*      <div className="space-y-4">*/}
      {/*        <div>*/}
      {/*          <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*            목표치*/}
      {/*          </Text>*/}
      {/*          <Input*/}
      {/*            type="number"*/}
      {/*            value={formData.threshold}*/}
      {/*            onChange={(e) =>*/}
      {/*              setFormData((prev) => ({*/}
      {/*                ...prev,*/}
      {/*                threshold: Number(e.target.value),*/}
      {/*              }))*/}
      {/*            }*/}
      {/*            className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"*/}
      {/*            placeholder="30"*/}
      {/*          />*/}
      {/*        </div>*/}

      {/*        <div className="flex gap-3 w-1/4">*/}
      {/*          <Button*/}
      {/*            onClick={handleSave}*/}
      {/*            className="flex-1"*/}
      {/*            size={"sm"}*/}
      {/*            disabled={!formData.name || !formData.threshold}*/}
      {/*          >*/}
      {/*            수정하기*/}
      {/*          </Button>*/}
      {/*          <Button*/}
      {/*            onClick={handleCancel}*/}
      {/*            variant="secondary"*/}
      {/*            className="flex-1"*/}
      {/*            size={"sm"}*/}
      {/*          >*/}
      {/*            취소하기*/}
      {/*          </Button>*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*    </Card>*/}
      {/*  </div>*/}
      {/*)}*/}
    </div>
  );
};

export default ControlManageTab;
