import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Button,
} from "../../common";
import {
  Info,
  HelpCircle,
  Settings,
  Plus,
  Copy,
  Share,
  Mail,
  Github,
  FileText,
  User,
} from "lucide-react";

// TooltipDemo 컴포넌트 타입 정의
interface TooltipDemoProps {
  content?: React.ReactNode;
  triggerElement?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  hideArrow?: boolean;
}

// 툴팁 래퍼 컴포넌트
const TooltipDemo = ({
  content = "툴팁 내용",
  triggerElement = <Button variant="outline">마우스를 올려보세요</Button>,
  side = "top",
  align = "center",
  sideOffset = 4,
  hideArrow = false,
}: TooltipDemoProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{triggerElement}</TooltipTrigger>
      <TooltipContent
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={hideArrow ? "tooltip-no-arrow" : ""}
      >
        {content}
      </TooltipContent>
    </Tooltip>
  );
};

// 메타 타입 명시적으로 지정
const meta: Meta<typeof TooltipDemo> = {
  title: "UI/Tooltip",
  component: Tooltip as any, // 임시 타입 변환으로 에러 방지
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "요소에 마우스를 올렸을 때 추가 정보를 제공하는 툴팁 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    // TooltipDemo의 props에 맞게 argTypes 수정
    content: {
      description: "툴팁에 표시할 내용",
    },
    triggerElement: {
      description: "툴팁을 트리거할 요소",
    },
    side: {
      description: "툴팁이 표시될 방향",
      control: "select",
      options: ["top", "right", "bottom", "left"],
    },
    align: {
      description: "툴팁 정렬 방식",
      control: "select",
      options: ["start", "center", "end"],
    },
    sideOffset: {
      description: "툴팁과 트리거 요소 사이의 간격",
      control: "number",
    },
    hideArrow: {
      description: "툴팁 화살표 숨김 여부",
      control: "boolean",
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TooltipDemo>;

// 기본 툴팁
export const Default: Story = {
  render: () => <TooltipDemo />,
  parameters: {
    docs: {
      description: {
        story: "기본 툴팁 예시입니다.",
      },
    },
  },
};

// 단순 텍스트 툴팁
export const SimpleText: Story = {
  render: () => (
    <TooltipDemo
      content="사용자 계정 정보"
      triggerElement={
        <Button variant="outline" size="sm">
          <User />
        </Button>
      }
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "단순 텍스트가 포함된 툴팁입니다.",
      },
    },
  },
};

// 아이콘과 함께 표시
export const WithIcon: Story = {
  render: () => (
    <TooltipDemo
      content={
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4" />
          <span>중요한 정보입니다</span>
        </div>
      }
      triggerElement={
        <Button variant="outline">
          <HelpCircle className="mr-2 h-4 w-4" />
          도움말
        </Button>
      }
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "아이콘이 포함된 툴팁입니다.",
      },
    },
  },
};

// 다양한 방향의 툴팁
export const Positions: Story = {
  render: () => (
    <div className="flex items-center justify-center gap-6">
      <TooltipDemo
        content="위쪽 툴팁"
        side="top"
        triggerElement={
          <Button size="sm" variant="outline">
            위
          </Button>
        }
      />
      <TooltipDemo
        content="오른쪽 툴팁"
        side="right"
        triggerElement={
          <Button size="sm" variant="outline">
            오른쪽
          </Button>
        }
      />
      <TooltipDemo
        content="아래쪽 툴팁"
        side="bottom"
        triggerElement={
          <Button size="sm" variant="outline">
            아래
          </Button>
        }
      />
      <TooltipDemo
        content="왼쪽 툴팁"
        side="left"
        triggerElement={
          <Button size="sm" variant="outline">
            왼쪽
          </Button>
        }
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "다양한 방향으로 표시되는 툴팁입니다.",
      },
    },
  },
};

// 정렬 옵션
export const Alignment: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-6">
        <TooltipDemo
          content="시작 정렬"
          align="start"
          triggerElement={
            <Button size="sm" variant="outline">
              시작 정렬
            </Button>
          }
        />
        <TooltipDemo
          content="중앙 정렬"
          align="center"
          triggerElement={
            <Button size="sm" variant="outline">
              중앙 정렬
            </Button>
          }
        />
        <TooltipDemo
          content="끝 정렬"
          align="end"
          triggerElement={
            <Button size="sm" variant="outline">
              끝 정렬
            </Button>
          }
        />
      </div>
      <div className="pt-10">
        <TooltipDemo
          content="더 큰 오프셋"
          sideOffset={10}
          triggerElement={
            <Button size="sm" variant="outline">
              큰 오프셋
            </Button>
          }
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "다양한 정렬 옵션이 적용된 툴팁입니다.",
      },
    },
  },
};

// 여러 줄 텍스트
export const MultilineContent: Story = {
  render: () => (
    <TooltipDemo
      content={
        <div className="max-w-[200px] text-sm">
          <p>이 기능은 사용자 데이터를 분석하여 개인화된 추천을 제공합니다.</p>
          <p className="mt-1 text-xs text-muted-foreground">
            데이터 수집 및 사용에 대한 자세한 내용은 개인정보 처리방침을
            참조하세요.
          </p>
        </div>
      }
      triggerElement={
        <Button variant="outline">
          <Settings className="mr-2 h-4 w-4" />
          고급 설정
        </Button>
      }
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "여러 줄의 텍스트가 포함된 툴팁입니다.",
      },
    },
  },
};

// 목록이 포함된 툴팁
export const WithList: Story = {
  render: () => (
    <TooltipDemo
      content={
        <div className="space-y-1">
          <p className="font-medium">단축키:</p>
          <ul className="text-xs">
            <li className="flex justify-between gap-4">
              <span>새 항목 추가</span>
              <span className="text-muted-foreground">⌘+N</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>저장</span>
              <span className="text-muted-foreground">⌘+S</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>검색</span>
              <span className="text-muted-foreground">⌘+F</span>
            </li>
          </ul>
        </div>
      }
      triggerElement={<Button variant="outline">단축키 보기</Button>}
      side="right"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "목록이 포함된 툴팁입니다.",
      },
    },
  },
};

// 아이콘 버튼에 툴팁
export const IconButtonTooltips: Story = {
  render: () => (
    <div className="flex gap-2">
      <TooltipDemo
        content="추가"
        triggerElement={
          <Button size="sm" variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        }
      />
      <TooltipDemo
        content="복사"
        triggerElement={
          <Button size="sm" variant="outline">
            <Copy className="h-4 w-4" />
          </Button>
        }
      />
      <TooltipDemo
        content="공유"
        triggerElement={
          <Button size="sm" variant="outline">
            <Share className="h-4 w-4" />
          </Button>
        }
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "아이콘 버튼에 적용된 툴팁 예시입니다.",
      },
    },
  },
};

// 링크를 포함한 툴팁
export const WithLinks: Story = {
  render: () => (
    <TooltipDemo
      content={
        <div className="space-y-1 max-w-[200px]">
          <p>연락처 정보:</p>
          <div className="flex items-center gap-2 text-xs">
            <Mail className="h-3 w-3" />
            <a href="#" className="underline">
              support@example.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Github className="h-3 w-3" />
            <a href="#" className="underline">
              github.com/example
            </a>
          </div>
        </div>
      }
      triggerElement={<Button variant="outline">연락처 정보</Button>}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "링크를 포함한 툴팁 예시입니다.",
      },
    },
  },
};

// 문서 정보 툴팁
export const DocumentInfo: Story = {
  render: () => (
    <div className="flex items-center gap-2 rounded-md border p-2">
      <FileText className="h-5 w-5" />
      <span className="text-sm font-medium">중요한 문서.pdf</span>
      <TooltipDemo
        content={
          <div className="space-y-1 max-w-[200px]">
            <p className="font-medium">파일 정보</p>
            <div className="grid grid-cols-2 gap-x-4 text-xs">
              <span className="text-muted-foreground">유형:</span>
              <span>PDF 문서</span>
              <span className="text-muted-foreground">크기:</span>
              <span>2.4 MB</span>
              <span className="text-muted-foreground">수정일:</span>
              <span>2025년 3월 15일</span>
              <span className="text-muted-foreground">생성자:</span>
              <span>홍길동</span>
            </div>
          </div>
        }
        triggerElement={<Info className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "문서 정보를 표시하는 툴팁 예시입니다.",
      },
    },
  },
};

// 간단한 툴팁에 화살표 제거
export const NoArrow: Story = {
  render: () => (
    <TooltipDemo
      content="화살표 없는 툴팁"
      triggerElement={<Button variant="outline">화살표 없음</Button>}
      hideArrow={true}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "화살표가 없는 단순한 툴팁입니다.",
      },
    },
  },
};

// 커스텀 스타일 툴팁
export const CustomStyled: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">커스텀 스타일</Button>
      </TooltipTrigger>
      <TooltipContent className="bg-blue-950 text-blue-50 border-blue-900">
        <span>특별한 스타일의 툴팁</span>
      </TooltipContent>
    </Tooltip>
  ),
  parameters: {
    docs: {
      description: {
        story: "커스텀 스타일이 적용된 툴팁입니다.",
      },
    },
  },
};

// 비활성화된 요소에 툴팁
export const DisabledElement: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex" tabIndex={0}>
          <Button variant="outline" disabled>
            비활성화된 버튼
          </Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>
        <span>비활성화된 요소에도 툴팁 표시</span>
      </TooltipContent>
    </Tooltip>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "비활성화된 요소에도 툴팁을 표시하는 예시입니다. span으로 감싸고 tabIndex를 설정하여 포커스를 받을 수 있게 합니다.",
      },
    },
  },
};

// 텍스트 링크에 툴팁
export const TextLinkTooltip: Story = {
  render: () => (
    <div className="text-center">
      <p className="text-sm">
        자세한 내용은
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href="#"
              className="mx-1 font-medium text-blue-600 underline underline-offset-4"
            >
              이용약관
            </a>
          </TooltipTrigger>
          <TooltipContent>
            <span>약관 페이지로 이동합니다</span>
          </TooltipContent>
        </Tooltip>
        을 참조하세요.
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "텍스트 링크에 툴팁을 적용한 예시입니다.",
      },
    },
  },
};
