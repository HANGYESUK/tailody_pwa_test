import React, { useState } from "react";
import {
  Button,
  Card,
  Input,
  Select,
  Text,
  TextArea,
  toastMessage,
} from "@repo/ui";
import {
  Condition,
  DETECTION_STATUS_ENUM,
  getDetections,
  GetDetectionsContent,
  postDetectionControl,
} from "@repo/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import EscalationAlertItem from "@/components/feature/alert/EscalationAlertItem.tsx";
import { Controller, useForm } from "react-hook-form";

const SKELETON_ARR = [0, 1, 2, 3, 4];

type DetectionForm = {
  detectionId: string;
  name: string;
  state: DETECTION_STATUS_ENUM;
  action: string;
};

// 이상치 감지 상태 옵션
const detectionStateOptions = [
  { label: "발생", value: DETECTION_STATUS_ENUM.ACTIVE },
  { label: "조치중", value: DETECTION_STATUS_ENUM.RESOLVING },
  { label: "조치완료", value: DETECTION_STATUS_ENUM.RESOLVED },
];

interface DetectionTabProps {
  nodeId: number;
}

const DetectionTab = ({ nodeId }: DetectionTabProps) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Condition | null>(null);

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const {
    data: detections,
    isLoading: isDetectionsLoading,
    refetch: detectionsRefetch,
  } = useQuery({
    queryKey: ["getDetections", nodeId],
    queryFn: () =>
      getDetections({
        queryParams: { nodeId: nodeId, page, size },
      }),
  });

  // 조건 생성
  const { mutateAsync: updateDetection, isPending: isUpdateDetectionLoading } =
    useMutation({
      mutationFn: (params: {
        pathParams: { detectionId: string };
        bodyParams: {
          status: DETECTION_STATUS_ENUM;
          comment: string;
        };
      }) => postDetectionControl(params),
      onSuccess: (data) => {
        if (data.success) {
          toastMessage({
            message: "이상치 조치가 완료되었습니다.",
            type: "success",
          });
          setIsFormVisible(false);
          resetForm();
        } else {
          toastMessage({
            message: "이상치 조치가 실패했습니다",
            type: "error",
          });
        }
      },
      onError: (error) => {
        console.log(`이상치 조치 실패`, error);
        toastMessage({
          message: "이상치 조치가 실패했습니다",
          type: "error",
        });
      },
    });

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = useForm<DetectionForm>({
    defaultValues: {
      state: DETECTION_STATUS_ENUM.RESOLVING,
      action: "",
    },
  });

  const handleClickDetection = (detection: GetDetectionsContent) => {
    if (detection.status === DETECTION_STATUS_ENUM.RESOLVED) {
      toastMessage({
        message: "이미 조치완료된 감지입니다.",
        type: "warning",
      });
    } else {
      setValue("name", detection.conditionName);
      setValue("detectionId", detection.id);
      setIsFormVisible(true);
    }
  };

  // 폼 초기화
  const resetForm = () => {
    reset();
    setEditingItem(null);
  };

  // 폼 저장
  const handleSave = async (data: DetectionForm) => {
    await updateDetection({
      pathParams: {
        detectionId: data.detectionId,
      },
      bodyParams: {
        status: data.state,
        comment: data.action,
      },
    });
  };

  // 취소
  const handleCancel = () => {
    setIsFormVisible(false);
    resetForm();
  };

  return (
    <div className="flex h-full gap-6 p-6">
      {/* 좌측 목록 영역 */}
      <div className={isFormVisible ? "flex-1" : "w-full"}>
        <Card className="p-6 h-full">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                이상치 감지
              </Text>
            </div>
          </div>

          <div className="space-y-4">
            {isDetectionsLoading ? (
              SKELETON_ARR.map((item) => (
                <Card key={item} className="w-full" isLoading={true} />
              ))
            ) : detections?.data && detections?.data?.content?.length > 0 ? (
              <>
                {detections?.data?.content.map((detection) => (
                  <div className={"flex justify-between items-center"}>
                    <div className={"flex-1"}>
                      <EscalationAlertItem
                        key={detection.id}
                        detectionId={detection.id}
                      />
                    </div>
                    <div>
                      <Button
                        variant={"ghost"}
                        onClick={() => handleClickDetection(detection)}
                      >
                        조치
                      </Button>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div className="flex flex-col justify-center items-center h-full w-full">
                <div>
                  <Text variant={"secondary"}>감지된 이상치가 없습니다.</Text>
                </div>
                <div>
                  <Text variant={"secondary"} size="sm" className="mt-2">
                    알림 설정을 통해 감지를 원하는 이상치를 설정해 보세요.
                  </Text>
                </div>
              </div>
            )}
            {/*{isConditionLoading ? (*/}
            {/*  SKELETON_ARR.map((item) => (*/}
            {/*    <Card key={item} className="w-full" isLoading={true} />*/}
            {/*  ))*/}
            {/*) : conditions.length > 0 ? (*/}
            {/*  conditions.map((item) => (*/}
            {/*    <div*/}
            {/*      key={item.id}*/}
            {/*      className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"*/}
            {/*    >*/}
            {/*      <div className="flex-1">*/}
            {/*        <Text variant="label" className="font-medium">*/}
            {/*          {item.name}*/}
            {/*        </Text>*/}
            {/*      </div>*/}

            {/*      <div className="flex items-center gap-4">*/}
            {/*        <div className="text-right">*/}
            {/*          <Text variant="label">*/}
            {/*            {getConditionText(item.metadata.thresholdType)}{" "}*/}
            {/*            {item.metadata.thresholdValue}*/}
            {/*            {getUnit(item.metricType)}*/}
            {/*          </Text>*/}
            {/*        </div>*/}

            {/*        <Text*/}
            {/*          variant="secondary"*/}
            {/*          className="cursor-pointer hover:text-blue-600"*/}
            {/*          bold*/}
            {/*          onClick={() => handleEditClick(item)}*/}
            {/*        >*/}
            {/*          수정*/}
            {/*        </Text>*/}

            {/*        <Toggle*/}
            {/*          checked={item.active}*/}
            {/*          onCheckedChange={(checked) =>*/}
            {/*            handleToggleChange(item.id, checked)*/}
            {/*          }*/}
            {/*          disabled={isLoading}*/}
            {/*        />*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*  ))*/}
            {/*) : (*/}
            {/*  <div className="flex flex-col justify-center items-center h-full w-full">*/}
            {/*    <div>*/}
            {/*      <Text variant={"secondary"}>감지된 이상치가 없습니다.</Text>*/}
            {/*    </div>*/}
            {/*    <div>*/}
            {/*      <Text variant={"secondary"} size="sm" className="mt-2">*/}
            {/*        알림 설정을 통해 감지를 원하는 이상치를 설정해 보세요.*/}
            {/*      </Text>*/}
            {/*    </div>*/}
            {/*  </div>*/}
            {/*)}*/}
          </div>
        </Card>
      </div>

      {/* 우측 폼 영역 */}
      {isFormVisible && (
        <div className="flex-1 overflow-y-auto">
          <Card className="p-6 h-full">
            <form onSubmit={handleSubmit(handleSave)}>
              <div className="flex justify-between items-center mb-6">
                <Text variant="label" size="lg">
                  이상치 조치
                </Text>
              </div>

              <div className="space-y-4">
                <div>
                  <Text size="sm" className="text-gray-600 mb-2">
                    이상치 조치
                  </Text>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <Input
                        type="text"
                        onChange={field.onChange}
                        disabled={true}
                        value={field.value || ""}
                        className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                        placeholder="알림 이름을 입력하세요"
                      />
                    )}
                  />
                  {errors.name && (
                    <Text className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </Text>
                  )}
                </div>

                <div>
                  <Text size="sm" className="text-gray-600 mb-2">
                    이상치 상태
                  </Text>
                  <Controller
                    name="state"
                    control={control}
                    render={({ field }) => (
                      <Select
                        options={detectionStateOptions}
                        value={watch("state")}
                        disabled={true}
                        onValueChange={(value) => {
                          setValue("state", value as DETECTION_STATUS_ENUM);
                        }}
                        placeholder="온도"
                      />
                    )}
                  />
                  {errors.action && (
                    <Text className="text-red-500 text-sm mt-1">
                      {errors.action.message}
                    </Text>
                  )}
                </div>

                <div>
                  <Text size="sm" className="text-gray-600 mb-2">
                    조치 행위
                  </Text>
                  <Controller
                    name="action"
                    control={control}
                    rules={{
                      maxLength: {
                        value: 255,
                        message: "255자 이하로 입력해주세요.",
                      },
                    }}
                    render={({ field }) => (
                      <TextArea
                        maxLength={255}
                        className="h-20"
                        onChange={field.onChange}
                        value={field.value || ""}
                        placeholder={`조치행위를 작성해주세요\n ex) 냉방기 온도 22도로 설정 했습니다.`}
                      />
                    )}
                  />
                  {errors.action && (
                    <Text className="text-red-500 text-sm mt-1">
                      {errors.action.message}
                    </Text>
                  )}
                </div>

                <div className="flex gap-3 w-1/4">
                  <Button
                    variant="light"
                    type="submit"
                    className="flex-1"
                    disabled={
                      !isDirty ||
                      isDetectionsLoading ||
                      isUpdateDetectionLoading
                    }
                  >
                    조치하기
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
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DetectionTab;
