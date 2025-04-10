import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Separator } from "../../common";

const meta = {
  title: "UI/Separator",
  component: Separator,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "시각적으로 콘텐츠를 분리하는 구분선 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "구분선 방향",
      defaultValue: "horizontal",
    },
    decorative: {
      control: "boolean",
      description: "장식 요소로만 사용되는지 여부 (접근성 관련)",
      defaultValue: true,
    },
    className: {
      control: "text",
      description: "추가 CSS 클래스",
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof Separator>;

// 기본 구분선
export const Default: Story = {
  args: {
    orientation: "horizontal",
    decorative: true,
  },
  render: (args) => (
    <div className="w-[300px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">제목</h4>
        <p className="text-sm text-muted-foreground">
          설명 텍스트가 여기에 표시됩니다.
        </p>
      </div>
      <Separator {...args} className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>설정</div>
        <Separator orientation="vertical" />
        <div>개인정보</div>
        <Separator orientation="vertical" />
        <div>알림</div>
      </div>
    </div>
  ),
};

// 가로 구분선
export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div className="w-[300px]">
      <h4 className="mb-2 text-sm font-medium">항목 그룹 1</h4>
      <p className="text-sm text-muted-foreground">
        첫 번째 항목 그룹에 대한 콘텐츠입니다.
      </p>
      <Separator {...args} className="my-4" />
      <h4 className="mb-2 text-sm font-medium">항목 그룹 2</h4>
      <p className="text-sm text-muted-foreground">
        두 번째 항목 그룹에 대한 콘텐츠입니다.
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "가로 방향의 구분선입니다. 콘텐츠를 위아래로 분리합니다.",
      },
    },
  },
};

// 세로 구분선
export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <div className="flex h-[100px] items-center">
      <div className="px-4 text-sm">항목 1</div>
      <Separator {...args} className="h-full" />
      <div className="px-4 text-sm">항목 2</div>
      <Separator {...args} className="h-full" />
      <div className="px-4 text-sm">항목 3</div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "세로 방향의 구분선입니다. 콘텐츠를 좌우로 분리합니다.",
      },
    },
  },
};

// 메뉴 구분선
export const Menu: Story = {
  render: () => (
    <div className="w-[200px] rounded-md border p-2">
      <div className="py-1.5 px-2 text-sm">내 프로필</div>
      <div className="py-1.5 px-2 text-sm">계정 설정</div>
      <Separator className="my-1" />
      <div className="py-1.5 px-2 text-sm">지원</div>
      <div className="py-1.5 px-2 text-sm">API 문서</div>
      <Separator className="my-1" />
      <div className="py-1.5 px-2 text-sm text-red-500">로그아웃</div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "드롭다운 메뉴에서 항목을 그룹화하는 구분선 예시입니다.",
      },
    },
  },
};

// 커스텀 스타일 구분선
export const CustomStyled: Story = {
  render: () => (
    <div className="w-[300px]">
      <h4 className="mb-2 text-sm font-medium">기본 구분선</h4>
      <Separator className="my-2" />

      <h4 className="mb-2 mt-4 text-sm font-medium">두꺼운 구분선</h4>
      <Separator className="my-2 h-[2px]" />

      <h4 className="mb-2 mt-4 text-sm font-medium">굵은 테마 색상 구분선</h4>
      <Separator className="my-2 h-[3px] bg-primary" />

      <h4 className="mb-2 mt-4 text-sm font-medium">점선 구분선</h4>
      <div className="flex items-center gap-2">
        <div className="h-[1px] w-full border-t border-dashed border-border" />
      </div>

      <h4 className="mb-2 mt-4 text-sm font-medium">그라데이션 구분선</h4>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "다양한 스타일로 커스터마이징된 구분선 예시입니다.",
      },
    },
  },
};

// 카드 헤더/푸터 구분선
export const WithCard: Story = {
  render: () => (
    <div className="w-[350px] rounded-lg border">
      <div className="p-4">
        <h3 className="text-lg font-medium">카드 제목</h3>
        <p className="text-sm text-muted-foreground">
          카드에 대한 간략한 설명입니다.
        </p>
      </div>
      <Separator />
      <div className="p-4">
        <p className="text-sm">
          카드의 주요 내용이 여기에 표시됩니다. 텍스트, 이미지 또는 기타
          콘텐츠를 포함할 수 있습니다.
        </p>
      </div>
      <Separator />
      <div className="flex items-center justify-end p-4">
        <button className="rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium">
          취소
        </button>
        <button className="ml-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          확인
        </button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "카드 헤더와 푸터를 분리하는 구분선 예시입니다.",
      },
    },
  },
};

// 탭/내비게이션 구분선
export const WithTabs: Story = {
  render: () => (
    <div className="w-[400px]">
      <div className="flex">
        <div className="border-b-2 border-primary px-4 py-2 font-medium">
          계정
        </div>
        <div className="px-4 py-2 text-muted-foreground">비밀번호</div>
        <div className="px-4 py-2 text-muted-foreground">개인정보</div>
        <div className="px-4 py-2 text-muted-foreground">알림</div>
      </div>
      <Separator />
      <div className="p-4">
        <p className="text-sm">선택한 탭의 콘텐츠가 여기에 표시됩니다.</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "탭 컴포넌트에서 헤더와 콘텐츠를 분리하는 구분선 예시입니다.",
      },
    },
  },
};
