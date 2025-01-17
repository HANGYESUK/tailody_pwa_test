import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Camera, Share, Trash } from "lucide-react";
import { Button, Drawer } from "../../common";

const meta: Meta<typeof Drawer> = {
  title: "UI/Drawer",
  component: Drawer,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "드로어 컴포넌트는 화면 하단에서 올라오는 형태의 오버레이 컴포넌트입니다. 주로 모바일 환경에서 추가 옵션이나 메뉴를 표시할 때 사용됩니다.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const drawerList = [
  {
    icon: Camera,
    label: "사진 촬영",
    onClick: () => console.log("사진 촬영 클릭"),
  },
  {
    icon: Share,
    label: "공유하기",
    onClick: () => console.log("공유하기 클릭"),
  },
  {
    icon: Trash,
    label: "삭제하기",
    onClick: () => console.log("삭제하기 클릭"),
  },
];

// 기본 드로어
const DefaultTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>기본 드로어 열기</Button>
      <Drawer
        open={isOpen}
        onOpenChange={setIsOpen}
        title="옵션 선택"
        drawerList={drawerList}
      />
    </div>
  );
};

export const Default: Story = {
  render: () => <DefaultTemplate />,
};

// 커스텀 너비 드로어
const CustomWidthTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>커스텀 너비 드로어 열기</Button>
      <Drawer
        open={isOpen}
        onOpenChange={setIsOpen}
        title="옵션 선택"
        drawerList={drawerList}
        className="max-w-[400px]"
      />
    </div>
  );
};

export const CustomWidth: Story = {
  render: () => <CustomWidthTemplate />,
};

// 커스텀 컨텐츠 드로어
const CustomContentTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>커스텀 컨텐츠 드로어 열기</Button>
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <div className="p-4">
          <h3 className="text-lg font-bold mb-4">커스텀 컨텐츠</h3>
          <p className="text-gray-600">
            이것은 커스텀 컨텐츠를 포함한 드로어입니다. 기본 drawerList 대신
            children prop을 사용하여 원하는 컨텐츠를 자유롭게 구성할 수
            있습니다.
          </p>
          <div className="mt-6">
            <Button onClick={() => setIsOpen(false)}>닫기</Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export const WithCustomContent: Story = {
  render: () => <CustomContentTemplate />,
};

// 긴 목록 드로어
const LongListTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const longDrawerList = Array.from({ length: 10 }, (_, i) => ({
    icon: Camera,
    label: `옵션 ${i + 1}`,
    onClick: () => console.log(`옵션 ${i + 1} 클릭`),
  }));

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>긴 목록 드로어 열기</Button>
      <Drawer
        open={isOpen}
        onOpenChange={setIsOpen}
        title="전체 옵션"
        drawerList={longDrawerList}
      />
    </div>
  );
};

export const WithLongList: Story = {
  render: () => <LongListTemplate />,
};

// 경고 드로어
const WarningTemplate = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const warningList = [
    {
      icon: Trash,
      label: "영구 삭제하기",
      onClick: () => {
        alert("항목이 영구적으로 삭제되었습니다.");
        setIsOpen(false);
      },
    },
  ];

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>경고 드로어 열기</Button>
      <Drawer
        open={isOpen}
        onOpenChange={setIsOpen}
        title="주의"
        drawerList={warningList}
      >
        <div className="p-4 text-center text-red-500">
          ⚠️ 이 작업은 되돌릴 수 없습니다
        </div>
      </Drawer>
    </div>
  );
};

export const Warning: Story = {
  render: () => <WarningTemplate />,
};
