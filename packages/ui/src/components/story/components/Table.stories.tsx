import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "../../common";
import { Button } from "../../common"; // 예시 컴포넌트로 가정
import { ArrowUpDown, MoreHorizontal, ArrowUp, ArrowDown } from "lucide-react";

// 테이블 컴포넌트에 대한 메타 정보 설정
const meta: Meta<typeof Table> = {
  title: "UI/Table",
  component: Table,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "데이터를 행과 열 형태로 표시하는 테이블 컴포넌트입니다. 다양한 하위 컴포넌트를 조합하여 사용할 수 있습니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      description: "테이블에 적용할 CSS 클래스",
      control: "text",
    },
    isLoading: {
      description: "테이블 로딩 상태",
      control: "boolean",
      defaultValue: false,
    },
    skeletonRows: {
      description: "로딩 시 표시할 스켈레톤 행 수",
      control: { type: "number", min: 1, max: 10 },
      defaultValue: 3,
    },
    skeletonCols: {
      description: "로딩 시 표시할 스켈레톤 열 수",
      control: { type: "number", min: 1, max: 10 },
      defaultValue: 4,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

// 기본 테이블 예시
export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>기본 테이블 예시</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>이름</TableHead>
          <TableHead>이메일</TableHead>
          <TableHead>역할</TableHead>
          <TableHead className="text-right">상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>홍길동</TableCell>
          <TableCell>hong@example.com</TableCell>
          <TableCell>관리자</TableCell>
          <TableCell className="text-right">활성</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>김철수</TableCell>
          <TableCell>kim@example.com</TableCell>
          <TableCell>일반 사용자</TableCell>
          <TableCell className="text-right">대기중</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>박영희</TableCell>
          <TableCell>park@example.com</TableCell>
          <TableCell>일반 사용자</TableCell>
          <TableCell className="text-right">활성</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  parameters: {
    docs: {
      description: {
        story: "기본적인 테이블 구조를 보여주는 예시입니다.",
      },
    },
  },
};

// 로딩 상태 테이블
export const LoadingState: Story = {
  render: ({ isLoading = true, skeletonRows = 5, skeletonCols = 4 }) => (
    <Table
      isLoading={isLoading}
      skeletonRows={skeletonRows}
      skeletonCols={skeletonCols}
    >
      <TableCaption isLoading={isLoading}>사용자 데이터 테이블</TableCaption>
      <TableHeader isLoading={isLoading}>
        <TableRow>
          <TableHead>이름</TableHead>
          <TableHead>이메일</TableHead>
          <TableHead>역할</TableHead>
          <TableHead className="text-right">상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody isLoading={isLoading}>
        <TableRow>
          <TableCell>홍길동</TableCell>
          <TableCell>hong@example.com</TableCell>
          <TableCell>관리자</TableCell>
          <TableCell className="text-right">활성</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>김철수</TableCell>
          <TableCell>kim@example.com</TableCell>
          <TableCell>일반 사용자</TableCell>
          <TableCell className="text-right">대기중</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>박영희</TableCell>
          <TableCell>park@example.com</TableCell>
          <TableCell>일반 사용자</TableCell>
          <TableCell className="text-right">활성</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter isLoading={isLoading}>
        <TableRow>
          <TableCell colSpan={3}>총 사용자 수</TableCell>
          <TableCell className="text-right">3명</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
  args: {
    isLoading: true,
    skeletonRows: 5,
    skeletonCols: 4,
  },
  parameters: {
    docs: {
      description: {
        story:
          "테이블의 로딩 상태를 보여주는 예시입니다. isLoading, skeletonRows, skeletonCols 속성을 조절하여 다양한 로딩 상태를 테스트할 수 있습니다.",
      },
    },
  },
};

// 로딩 토글이 가능한 테이블
const LoadingToggleTable = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="mb-4">
        <Button onClick={() => setIsLoading(!isLoading)}>
          {isLoading ? "데이터 표시" : "로딩 상태 표시"}
        </Button>
      </div>

      <Table isLoading={isLoading} skeletonRows={4} skeletonCols={5}>
        <TableCaption isLoading={isLoading}>
          {isLoading ? "데이터를 불러오는 중..." : "사용자 데이터 테이블"}
        </TableCaption>
        <TableHeader isLoading={isLoading}>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>이름</TableHead>
            <TableHead>이메일</TableHead>
            <TableHead>역할</TableHead>
            <TableHead className="text-right">상태</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody isLoading={isLoading}>
          <TableRow>
            <TableCell className="font-medium">001</TableCell>
            <TableCell>홍길동</TableCell>
            <TableCell>hong@example.com</TableCell>
            <TableCell>관리자</TableCell>
            <TableCell className="text-right">활성</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">002</TableCell>
            <TableCell>김철수</TableCell>
            <TableCell>kim@example.com</TableCell>
            <TableCell>일반 사용자</TableCell>
            <TableCell className="text-right">대기중</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">003</TableCell>
            <TableCell>박영희</TableCell>
            <TableCell>park@example.com</TableCell>
            <TableCell>일반 사용자</TableCell>
            <TableCell className="text-right">활성</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">004</TableCell>
            <TableCell>이지은</TableCell>
            <TableCell>lee@example.com</TableCell>
            <TableCell>개발자</TableCell>
            <TableCell className="text-right">활성</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter isLoading={isLoading}>
          <TableRow>
            <TableCell colSpan={4}>총 사용자 수</TableCell>
            <TableCell className="text-right">4명</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export const ToggleLoading: Story = {
  render: () => <LoadingToggleTable />,
  parameters: {
    docs: {
      description: {
        story:
          "버튼을 통해 로딩 상태를 토글할 수 있는 예시입니다. 실제 사용에서의 인터랙션을 테스트할 수 있습니다.",
      },
    },
  },
};

// 정렬 및 스타일이 적용된 테이블
export const StyledTable: Story = {
  render: ({ isLoading = false }) => (
    <Table className="border rounded-md" isLoading={isLoading} skeletonRows={3}>
      <TableCaption isLoading={isLoading}>
        정렬 및 스타일이 적용된 테이블
      </TableCaption>
      <TableHeader className="bg-slate-100" isLoading={isLoading}>
        <TableRow>
          <TableHead className="w-[100px]">ID</TableHead>
          <TableHead>상품명</TableHead>
          <TableHead className="text-center">카테고리</TableHead>
          <TableHead className="text-right">가격</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody isLoading={isLoading}>
        <TableRow>
          <TableCell className="font-medium">PRD-001</TableCell>
          <TableCell>무선 이어폰</TableCell>
          <TableCell className="text-center">전자기기</TableCell>
          <TableCell className="text-right">129,000원</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">PRD-002</TableCell>
          <TableCell>스마트워치</TableCell>
          <TableCell className="text-center">전자기기</TableCell>
          <TableCell className="text-right">299,000원</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">PRD-003</TableCell>
          <TableCell>블루투스 스피커</TableCell>
          <TableCell className="text-center">오디오</TableCell>
          <TableCell className="text-right">89,000원</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter isLoading={isLoading}>
        <TableRow>
          <TableCell colSpan={3}>총 합계</TableCell>
          <TableCell className="text-right">517,000원</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
  args: {
    isLoading: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "정렬과 스타일이 적용된 테이블 예시입니다. 푸터가 포함되어 있으며, 로딩 상태를 토글하여 볼 수 있습니다.",
      },
    },
  },
};

// 다른 기존 스토리는 생략했습니다...
