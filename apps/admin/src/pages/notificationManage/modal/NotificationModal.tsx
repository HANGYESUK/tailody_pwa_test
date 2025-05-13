import {
  Button,
  Input,
  Modal,
  Select,
  Text,
  TextArea,
} from "../../../../../../packages/ui/src";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

interface UserModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

type NotificationFormType = {
  name: string;
  message: string;
  type: string;
  role: string;
  sourceType: string;
  channel: string;
};

const NotificationModal = ({
  open,
  onClose,
  title = "알림 생성",
}: UserModalProps) => {
  const [selectedNotification, setSelectedNotification] =
    useState<NotificationFormType>();

  const { register, setValue, formState, watch, handleSubmit } =
    useForm<NotificationFormType>({
      mode: "onChange",
      reValidateMode: "onChange",
    });

  return (
    <Modal
      open={open}
      onOpenChange={() => {
        onClose();
      }}
      primaryButton={
        <Button
          className="w-full"
          onClick={() => {
            onClose();
          }}
        >
          저장
        </Button>
      }
      secondaryButton={
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            onClose();
          }}
        >
          취소
        </Button>
      }
    >
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="flex flex-col gap-4 w-full text-left">
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            알림 제목
          </Text>
          <Input
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="이름을 입력하세요"
            {...register("name")}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            알림 내용
          </Text>
          <TextArea
            rows={10}
            // className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="이메일을 입력하세요"
            {...register("message")}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            알림 유형
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("name")}
            placeholder={"유형을 선택해주세요."}
            onValueChange={(sourceType) => setValue("sourceType", sourceType)}
            options={[
              {
                label: "INFO",
                value: "INFO",
              },
              {
                label: "WARNING",
                value: "WARNING",
              },
              {
                label: "CRITICAL",
                value: "CRITICAL",
              },
            ]}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            전송 대상 선택
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("role")}
            placeholder={"채널을 선택해주세요."}
            onValueChange={(role) => setValue("role", role)}
            options={[
              {
                label: "ALL",
                value: "ALL",
              },
              {
                label: "NODE",
                value: "NODE",
              },
            ]}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            발송타입
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("channel")}
            placeholder={"발송타입을 선택해주세요."}
            onValueChange={(channel) => setValue("channel", channel)}
            options={[
              {
                label: "ADMIN",
                value: "ADMIN",
              },
              {
                label: "USER",
                value: "USER",
              },
            ]}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            예약 시간
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("sourceType")}
            placeholder={"예약시간을 선택해주세요."}
            onValueChange={(sourceType) =>
              setSelectedNotification((prev) => {
                if (prev) {
                  return { ...prev, sourceType: sourceType };
                }
              })
            }
            options={[
              {
                label: "ADMIN",
                value: "ADMIN",
              },
              {
                label: "USER",
                value: "USER",
              },
            ]}
          />
        </div>
      </div>
    </Modal>
  );
};

export default NotificationModal;
