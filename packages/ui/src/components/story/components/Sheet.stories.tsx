import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
  Button,
} from "../../common";

const meta = {
  title: "UI/Sheet",
  component: Sheet,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "화면 가장자리에서 슬라이딩되는 패널 컴포넌트입니다. 모달과 유사하지만 화면 가장자리에 표시됩니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      table: {
        disable: true,
      },
    },
  },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof Sheet>;

// 기본 래퍼 컴포넌트
const SheetDemo = ({
  side = "right",
  title = "시트 제목",
  description = "시트 설명 텍스트입니다.",
  buttonText = "시트 열기",
  showCloseButton = true,
  showFooter = true,
}: {
  side?: "top" | "right" | "bottom" | "left";
  title?: string;
  description?: string;
  buttonText?: string;
  showCloseButton?: boolean;
  showFooter?: boolean;
}) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{buttonText}</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>

        <div className="py-6">
          <p className="text-sm text-muted-foreground">
            이 곳에 시트의 주요 콘텐츠가 표시됩니다. 폼, 목록, 설명 등 다양한
            콘텐츠를 넣을 수 있습니다.
          </p>
        </div>

        {showFooter && (
          <SheetFooter>
            {showCloseButton && (
              <SheetClose asChild>
                <Button variant="outline">닫기</Button>
              </SheetClose>
            )}
            <Button>변경 저장</Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

export const Default: Story = {
  render: () => <SheetDemo />,
  parameters: {
    docs: {
      description: {
        story: "기본 시트 다이얼로그입니다. 오른쪽에서 슬라이딩됩니다.",
      },
    },
  },
};

export const Left: Story = {
  render: () => <SheetDemo side="left" buttonText="왼쪽에서 열기" />,
  parameters: {
    docs: {
      description: {
        story: "왼쪽에서 슬라이딩되는 시트입니다.",
      },
    },
  },
};

export const Top: Story = {
  render: () => <SheetDemo side="top" buttonText="위에서 열기" />,
  parameters: {
    docs: {
      description: {
        story: "위에서 슬라이딩되는 시트입니다.",
      },
    },
  },
};

export const Bottom: Story = {
  render: () => <SheetDemo side="bottom" buttonText="아래에서 열기" />,
  parameters: {
    docs: {
      description: {
        story: "아래에서 슬라이딩되는 시트입니다.",
      },
    },
  },
};

export const WithoutFooter: Story = {
  render: () => <SheetDemo showFooter={false} />,
  parameters: {
    docs: {
      description: {
        story: "푸터가 없는 시트입니다.",
      },
    },
  },
};

export const WithoutCloseButton: Story = {
  render: () => <SheetDemo showCloseButton={false} />,
  parameters: {
    docs: {
      description: {
        story: "닫기 버튼이 없는 시트입니다. 저장 버튼만 표시됩니다.",
      },
    },
  },
};

export const CustomTitle: Story = {
  render: () => (
    <SheetDemo
      title="사용자 프로필 편집"
      description="프로필 정보를 수정하고 저장할 수 있습니다."
      buttonText="프로필 편집"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "사용자 정의 제목과 설명이 있는 시트입니다.",
      },
    },
  },
};

// 복잡한 폼 예시
export const WithForm: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">계정 설정</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>계정 설정</SheetTitle>
          <SheetDescription>
            사용자 계정 정보를 업데이트합니다. 변경 사항은 즉시 모든 서비스에
            반영됩니다.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="name" className="text-right text-sm font-medium">
              이름
            </label>
            <input
              id="name"
              defaultValue="홍길동"
              className="col-span-3 h-10 rounded-md border px-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label
              htmlFor="username"
              className="text-right text-sm font-medium"
            >
              사용자명
            </label>
            <input
              id="username"
              defaultValue="@honggildong"
              className="col-span-3 h-10 rounded-md border px-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="email" className="text-right text-sm font-medium">
              이메일
            </label>
            <input
              id="email"
              type="email"
              defaultValue="hong@example.com"
              className="col-span-3 h-10 rounded-md border px-3"
            />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">취소</Button>
          </SheetClose>
          <Button>저장하기</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  parameters: {
    docs: {
      description: {
        story: "폼이 포함된 더 복잡한 시트 예시입니다.",
      },
    },
  },
};

// 모바일 전화 목록 예시
export const MobileSheet: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">연락처 보기</Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[80%]">
        <SheetHeader>
          <SheetTitle>연락처</SheetTitle>
          <SheetDescription>즐겨찾는 연락처 목록입니다.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-2 py-4">
          {[
            { name: "홍길동", phone: "010-1234-5678" },
            { name: "김철수", phone: "010-2345-6789" },
            { name: "이영희", phone: "010-3456-7890" },
            { name: "박지성", phone: "010-4567-8901" },
            { name: "최유리", phone: "010-5678-9012" },
          ].map((contact, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div>
                <h3 className="font-medium">{contact.name}</h3>
                <p className="text-sm text-muted-foreground">{contact.phone}</p>
              </div>
              <Button variant="outline" size="sm">
                전화
              </Button>
            </div>
          ))}
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline" className="w-full">
              닫기
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "모바일 환경을 위한 하단 시트 예시입니다. 연락처 목록을 표시합니다.",
      },
    },
  },
};
