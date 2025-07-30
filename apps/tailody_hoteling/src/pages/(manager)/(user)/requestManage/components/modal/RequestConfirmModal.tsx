import { Modal, Text, TextArea } from "@repo/ui";
import React, { ReactNode } from "react";
import convertStringToDate from "@/utils/convertStringToDate.ts";
import { useQuery } from "@tanstack/react-query";
import { getPetDetail } from "@repo/api";

export type REQUEST_FORM_TYPE = {
  id: number;
  name: string;
  userId: string;
  phoneNumber?: string;
  petIds: string[];
  usageTime: number;
  approved: boolean;
  rejectReason?: string;
  requestAt?: string;
};

export interface RequestConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onChangeRejectReason?: (rejectReason: string) => void;
  title?: string;
  requestData?: REQUEST_FORM_TYPE;
  children?: ReactNode;
  isLoading?: boolean; // 로딩 상태 추가
  rightBtn?: ReactNode;
  leftBtn?: ReactNode;
}

const RequestConfirmModal = ({
  open,
  onClose,
  onChangeRejectReason,
  title,
  requestData,
  isLoading = false,
  rightBtn,
  leftBtn,
}: RequestConfirmModalProps) => {
  const {
    data: petDetail,
    isLoading: petDetailLoading,
    refetch: petDetailRefetch,
  } = useQuery({
    queryKey: ["getPetDetail", requestData],
    queryFn: () =>
      getPetDetail({ pathParams: { petId: requestData?.petIds[0] || "" } }),
    enabled: !!requestData?.petIds[0],
  });

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      showCloseIcon={false}
      customSize={true}
      width={"55vh"}
      height={"65vh"}
      primaryButton={rightBtn}
      secondaryButton={leftBtn}
    >
      <div className="w-full h-full text-left space-y-4 p-4">
        <div className={"border-b border-gray-100"}>
          <Text variant="label" size={"2xl"} className="mb-2">
            {title}
          </Text>
        </div>
        <div className="my-2 px-4 text-left flex-1 flex flex-col items-start justify-start gap-2">
          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" bold>
                이름
              </Text>
            </div>
            <div>
              <Text variant={"secondary"} size="sm" bold>
                {requestData?.name}
              </Text>
            </div>
          </div>
          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" bold>
                연락처
              </Text>
            </div>
            <div>
              <Text variant={"secondary"} size="sm">
                {requestData?.phoneNumber ? requestData?.phoneNumber : "-"}
              </Text>
            </div>
          </div>
          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" bold>
                반려동물 사이즈
              </Text>
            </div>
            <div>
              <Text variant={"secondary"} size="sm">
                {petDetail?.data?.weight} Kg
              </Text>
            </div>
          </div>

          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" bold>
                이용예정 날짜
              </Text>
            </div>
            <div className={"flex justify-start items-center gap-2"}>
              <div>
                <Text variant={"secondary"} size="sm">
                  {convertStringToDate(requestData?.requestAt || "")}
                </Text>
              </div>
              <div>~</div>
              <div>
                <Text variant={"secondary"} size="sm">
                  {convertStringToDate(requestData?.requestAt || "")}
                </Text>
              </div>
            </div>
          </div>

          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" bold>
                이용 시간
              </Text>
            </div>
            <div>
              <Text variant={"secondary"} size="sm">
                {requestData?.usageTime}
              </Text>
            </div>
          </div>

          {onChangeRejectReason && (
            <div className="flex-col flex-1 justify-start items-center w-full">
              <div>
                <Text size="sm" bold>
                  반려 사유
                </Text>
              </div>
              <div>
                <TextArea
                  maxLength={255}
                  className="w-full px-3 h-20"
                  onChange={(e) => {
                    onChangeRejectReason(e.target.value);
                  }}
                  rows={5}
                  placeholder="단과, 무는 습성이 심해서요"
                />
              </div>
            </div>
          )}
        </div>

        <div>
          <Text variant={"secondary"} size={"sm"}>
            사용 가능한 하우스를 확인해주세요.
          </Text>
        </div>
      </div>
    </Modal>
  );
};

export default RequestConfirmModal;
