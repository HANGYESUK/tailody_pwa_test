import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Input,
  Select,
  Text,
  toastMessage,
  Toggle,
} from "@repo/ui";
import { CONDITION_OPTION_TYPE, METRIC_ENUM } from "@repo/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Condition,
  deleteCondition,
  getConditions,
  patchModifiedCondition,
  patchToggleCondition,
  postRegCondition,
} from "@repo/api";

const SKELETON_ARR = [0, 1, 2, 3, 4];

// 알림 타입별 옵션
const alertTypeOptions = [
  { label: "온도", value: METRIC_ENUM.TEMPERATURE },
  { label: "습도", value: METRIC_ENUM.HUMIDITY },
  { label: "공기질", value: METRIC_ENUM.DUST },
  { label: "소음", value: METRIC_ENUM.NOISE },
];

const conditionOptions = [
  { label: "상한", value: CONDITION_OPTION_TYPE.UPPER_BOUND },
  { label: "하한", value: CONDITION_OPTION_TYPE.LOWER_BOUND },
];

interface AlertManageTabProps {
  nodeId: number;
}

const AlertManageTab = ({ nodeId }: AlertManageTabProps) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Condition | null>(null);

  // API 호출
  const {
    data: conditionList,
    isLoading: isConditionLoading,
    refetch: conditionsRefetch,
  } = useQuery({
    queryKey: ["getConditions", nodeId],
    queryFn: () => getConditions({ pathParams: { nodeId } }),
    enabled: !!nodeId,
  });

  // Toggle 상태 변경
  const { mutateAsync: toggleCondition, isPending: isToggleIsPending } =
    useMutation({
      mutationFn: ({
        conditionId,
        isActive,
      }: {
        conditionId: string;
        isActive: boolean;
      }) =>
        patchToggleCondition({
          pathParams: { conditionId },
          bodyParams: { active: isActive },
        }),
      onSuccess: () => {
        toastMessage({
          message: "임계치 활성화 변경",
          type: "success",
        });
        conditionsRefetch();
      },
      onError: () => {
        toastMessage({
          message: "임계치 활성화 변경에 실패했습니다",
          type: "error",
        });
      },
    });

  // 조건 수정
  const { mutateAsync: modifiedCondition, isPending: isModifyIsPending } =
    useMutation({
      mutationFn: (params: {
        pathParams: { nodeId: number; conditionId: string };
        bodyParams: {
          nodeId: number;
          name: string;
          metricType: METRIC_ENUM;
          metadata: {
            thresholdType: CONDITION_OPTION_TYPE;
            thresholdValue: number;
            unit: string;
            severity: string;
          };
        };
      }) =>
        patchModifiedCondition({
          pathParams: params.pathParams,
          bodyParams: params.bodyParams,
        }),
      onSuccess: () => {
        toastMessage({
          message: "알림 설정이 수정되었습니다",
          type: "success",
        });
        conditionsRefetch();
        setIsFormVisible(false);
        resetForm();
      },
      onError: () => {
        toastMessage({
          message: "알림 설정 수정에 실패했습니다",
          type: "error",
        });
      },
    });

  // 조건 삭제
  const { mutateAsync: delCondition, isPending: isDeleteIsPending } =
    useMutation({
      mutationFn: (conditionId: string) =>
        deleteCondition({ pathParams: { conditionId } }),
      onSuccess: () => {
        toastMessage({
          message: "알림 설정이 삭제되었습니다",
          type: "success",
        });
        conditionsRefetch();
        setIsFormVisible(false);
        resetForm();
      },
      onError: () => {
        toastMessage({
          message: "알림 설정 삭제에 실패했습니다",
          type: "error",
        });
      },
    });

  // 조건 생성
  const { mutateAsync: regCondition, isPending: isCreateIsPending } =
    useMutation({
      mutationFn: (params: {
        bodyParams: {
          nodeId: number;
          name: string;
          metricType: METRIC_ENUM;
          metadata: {
            thresholdType: CONDITION_OPTION_TYPE;
            thresholdValue: number;
            unit: string;
            severity: string;
          };
        };
      }) => postRegCondition(params),
      onSuccess: () => {
        toastMessage({
          message: "새 알림 설정이 생성되었습니다",
          type: "success",
        });
        conditionsRefetch();
        setIsFormVisible(false);
        resetForm();
      },
      onError: () => {
        toastMessage({
          message: "알림 설정 생성에 실패했습니다",
          type: "error",
        });
      },
    });

  const isLoading = useMemo(() => {
    return (
      isConditionLoading ||
      isModifyIsPending ||
      isCreateIsPending ||
      isDeleteIsPending
    );
  }, [
    isConditionLoading,
    isModifyIsPending,
    isCreateIsPending,
    isDeleteIsPending,
  ]);

  // 폼 상태
  const [formData, setFormData] = useState({
    name: "",
    type: METRIC_ENUM.TEMPERATURE,
    threshold: 0,
    condition: CONDITION_OPTION_TYPE.UPPER_BOUND,
  });

  // 폼 초기화
  const resetForm = () => {
    setFormData({
      name: "",
      type: METRIC_ENUM.TEMPERATURE,
      threshold: 0,
      condition: CONDITION_OPTION_TYPE.UPPER_BOUND,
    });
    setEditingItem(null);
  };

  // 추가 버튼 클릭
  const handleAddClick = () => {
    resetForm();
    setIsFormVisible(true);
  };

  // 수정 버튼 클릭
  const handleEditClick = (item: Condition) => {
    setFormData({
      name: item.name,
      type: item.metricType,
      threshold: item.metadata.thresholdValue,
      condition: item.metadata.thresholdType,
    });
    setEditingItem(item);
    setIsFormVisible(true);
  };

  // 토글 변경 핸들러
  const handleToggleChange = async (conditionId: string, enabled: boolean) => {
    try {
      await toggleCondition({ conditionId, isActive: enabled });
    } catch (error) {
      console.error("Toggle failed:", error);
    }
  };

  // 폼 저장
  const handleSave = async () => {
    if (!formData.name || !formData.threshold) {
      toastMessage({
        message: "모든 필드를 입력해주세요",
        type: "error",
      });
      return;
    }

    const unit = getUnit(formData.type);

    if (editingItem) {
      // 수정
      try {
        await modifiedCondition({
          pathParams: {
            nodeId: editingItem.nodeIds[0] || 0,
            conditionId: editingItem.id,
          },
          bodyParams: {
            nodeId,
            name: formData.name,
            metricType: formData.type,
            metadata: {
              thresholdType: formData.condition,
              thresholdValue: formData.threshold,
              unit: unit,
              severity: "HIGH", // 기본값 설정
            },
          },
        });
      } catch (error) {
        console.error("Modify failed:", error);
      }
    } else {
      // 추가
      try {
        await regCondition({
          bodyParams: {
            nodeId: nodeId,
            name: formData.name,
            metricType: formData.type,
            metadata: {
              thresholdType: formData.condition,
              thresholdValue: formData.threshold,
              unit: unit,
              severity: "HIGH", // 기본값 설정
            },
          },
        });
      } catch (error) {
        console.error("Create failed:", error);
      }
    }
  };

  // 삭제 핸들러
  const handleDelete = async () => {
    if (!editingItem) return;

    try {
      await delCondition(editingItem.id);
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  // 취소
  const handleCancel = () => {
    setIsFormVisible(false);
    resetForm();
  };

  // 단위 가져오기
  const getUnit = (type: METRIC_ENUM) => {
    switch (type) {
      case METRIC_ENUM.TEMPERATURE:
        return "°C";
      case METRIC_ENUM.HUMIDITY:
        return "%";
      case METRIC_ENUM.NOISE:
        return "dB";
      case METRIC_ENUM.DUST:
        return "μg/m³";
      default:
        return "";
    }
  };

  // 조건 타입 표시 텍스트
  const getConditionText = (type: CONDITION_OPTION_TYPE) => {
    return type === CONDITION_OPTION_TYPE.UPPER_BOUND ? "상한" : "하한";
  };

  const conditions = conditionList?.data || [];

  return (
    <div className="flex h-full gap-6 p-6">
      {/* 좌측 목록 영역 */}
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
                className="text-blue-500"
              >
                추가
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {isConditionLoading ? (
              SKELETON_ARR.map((item) => (
                <Card key={item} className="w-full" isLoading={true} />
              ))
            ) : conditions.length > 0 ? (
              conditions.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <Text variant="label" className="font-medium">
                      {item.name}
                    </Text>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <Text variant="label">
                        {getConditionText(item.metadata.thresholdType)}{" "}
                        {item.metadata.thresholdValue}
                        {getUnit(item.metricType)}
                      </Text>
                    </div>

                    <Text
                      variant="secondary"
                      className="cursor-pointer hover:text-blue-600"
                      bold
                      onClick={() => handleEditClick(item)}
                    >
                      수정
                    </Text>

                    <Toggle
                      checked={item.active}
                      onCheckedChange={(checked) =>
                        handleToggleChange(item.id, checked)
                      }
                      disabled={isLoading}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col justify-center items-center h-full w-full">
                <div>
                  <Text variant={"secondary"}>설정된 알림이 없습니다.</Text>
                </div>
                <div>
                  <Text variant={"secondary"} size="sm" className="mt-2">
                    추가 버튼을 눌러 새로운 알림을 설정해보세요.
                  </Text>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* 우측 폼 영역 */}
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
                      type: value as METRIC_ENUM,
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
                      condition: value as CONDITION_OPTION_TYPE,
                    }))
                  }
                  placeholder="상한"
                />
              </div>

              {editingItem && (
                <div className="py-2">
                  <Text
                    variant="default"
                    className="cursor-pointer text-red-500 hover:text-red-700"
                    onClick={handleDelete}
                  >
                    삭제하기
                  </Text>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={handleSave}
                  className="flex-1"
                  disabled={!formData.name || !formData.threshold || isLoading}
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
