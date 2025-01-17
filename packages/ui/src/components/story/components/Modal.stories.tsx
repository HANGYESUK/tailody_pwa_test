import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../common";
import Modal from "../../common/dialog";

const meta: Meta<typeof Modal> = {
  title: "UI/Modal",
  component: Modal,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "모달 컴포넌트는 사용자의 주의를 특정 콘텐츠나 작업에 집중시키기 위한 오버레이 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 모달
const DefaultTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>기본 모달 열기</Button>
      <Modal
        open={isOpen}
        onOpenChange={setIsOpen}
        primaryButton={<Button onClick={() => setIsOpen(false)}>확인</Button>}
      >
        기본 모달 내용입니다.
      </Modal>
    </div>
  );
};

export const Default: Story = {
  render: () => <DefaultTemplate />,
};

// 두 개의 버튼이 있는 모달
const TwoButtonsTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>두 버튼 모달 열기</Button>
      <Modal
        open={isOpen}
        onOpenChange={setIsOpen}
        primaryButton={<Button onClick={() => setIsOpen(false)}>확인</Button>}
        secondaryButton={
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            취소
          </Button>
        }
      >
        두 개의 버튼이 있는 모달입니다.
      </Modal>
    </div>
  );
};

export const WithTwoButtons: Story = {
  render: () => <TwoButtonsTemplate />,
};

// 제출 기능이 있는 모달
const SubmitTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSubmit = () => {
    alert("제출되었습니다.");
    setIsOpen(false);
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>제출 모달 열기</Button>
      <Modal
        open={isOpen}
        onOpenChange={setIsOpen}
        hasSubmit={true}
        primaryButton={<Button onClick={handleSubmit}>제출하기</Button>}
      >
        제출 기능이 포함된 모달입니다.
      </Modal>
    </div>
  );
};

export const WithSubmit: Story = {
  render: () => <SubmitTemplate />,
};

// 긴 내용이 있는 모달
const LongContentTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>긴 내용 모달 열기</Button>
      <Modal
        open={isOpen}
        onOpenChange={setIsOpen}
        primaryButton={<Button onClick={() => setIsOpen(false)}>확인</Button>}
      >
        <h3 className="text-lg font-bold mb-4">중요 안내사항</h3>
        <p className="mb-4">
          이것은 긴 내용이 포함된 모달입니다. 모달은 스크롤이 가능하며, 사용자가
          긴 내용을 읽을 수 있습니다.
        </p>
        <p>
          추가적인 내용이 여기에 들어갈 수 있습니다. 필요한 만큼 내용을 추가할
          수 있습니다.
        </p>
      </Modal>
    </div>
  );
};

export const WithLongContent: Story = {
  render: () => <LongContentTemplate />,
};

// 커스텀 스타일이 적용된 모달
const CustomStyledTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>커스텀 스타일 모달 열기</Button>
      <Modal
        open={isOpen}
        onOpenChange={setIsOpen}
        primaryButton={<Button onClick={() => setIsOpen(false)}>확인</Button>}
        footerClassName="pt-6 border-t border-gray-200"
      >
        커스텀 스타일이 적용된 모달입니다.
      </Modal>
    </div>
  );
};

export const CustomStyled: Story = {
  render: () => <CustomStyledTemplate />,
};

// 경고 모달
const WarningTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>경고 모달 열기</Button>
      <Modal
        open={isOpen}
        onOpenChange={setIsOpen}
        primaryButton={<Button onClick={() => setIsOpen(false)}>삭제</Button>}
        secondaryButton={
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            취소
          </Button>
        }
      >
        <div className="text-center">
          <span className="text-red-500 text-xl mb-4 block">⚠️</span>
          <h3 className="text-lg font-bold mb-2">경고</h3>
          <p className="text-gray-600">
            이 작업은 되돌릴 수 없습니다. 계속하시겠습니까?
          </p>
        </div>
      </Modal>
    </div>
  );
};

export const Warning: Story = {
  render: () => <WarningTemplate />,
};
