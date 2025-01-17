import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  Checkbox,
} from "../../common";
import { Button } from "../../common";

const meta: Meta<typeof Card> = {
  title: "UI/Card",
  component: Card,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["asChild", "ref", "defaultValue"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    status: {
      control: "select",
      options: ["warning", "success", "error"],
      defaultValue: "카드의 상태값",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>카드 제목</CardTitle>
        <CardDescription>카드에 대한 간단한 설명입니다.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>카드의 주요 내용이 들어갑니다.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
          확인
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const StatusStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Card className="w-[350px]" status="success">
        <CardHeader>
          <CardTitle>성공 상태</CardTitle>
          <CardDescription>성공 상태의 카드입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>작업이 성공적으로 완료되었습니다.</p>
        </CardContent>
      </Card>

      <Card className="w-[350px]" status="error">
        <CardHeader>
          <CardTitle>에러 상태</CardTitle>
          <CardDescription>에러 상태의 카드입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>작업 중 문제가 발생했습니다.</p>
        </CardContent>
      </Card>

      <Card className="w-[350px]" status="warning">
        <CardHeader>
          <CardTitle>경고 상태</CardTitle>
          <CardDescription>경고 상태의 카드입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>주의가 필요한 상태입니다.</p>
        </CardContent>
      </Card>
    </div>
  ),
};

export const SimpleCard: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>간단한 카드</CardTitle>
      </CardHeader>
      <CardContent>
        <p>최소한의 구성 요소만 포함된 카드입니다.</p>
      </CardContent>
    </Card>
  ),
};

export const WithImage: Story = {
  render: () => (
    <Card className="w-[350px]">
      <img
        src="https://www.ekn.kr/mnt/file_m/202404/news-p.v1.20240412.92a93da4f42e4dddbaa62431c6b04d18_P2.jpg"
        alt="Card cover"
        className="w-full h-[200px] object-cover rounded-t-lg"
      />
      <CardHeader>
        <CardTitle>이미지 카드</CardTitle>
        <CardDescription>상단에 이미지가 있는 카드입니다.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>이미지와 함께 표시되는 컨텐츠입니다.</p>
      </CardContent>
    </Card>
  ),
};

export const WithMultipleButtons: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>결제 확인</CardTitle>
        <CardDescription>결제를 진행하시겠습니까?</CardDescription>
      </CardHeader>
      <CardContent>
        <p>총 결제금액: 50,000원</p>
      </CardContent>
      <CardFooter className="flex justify-between gap-4">
        <Button variant="outline" className="w-full">
          취소
        </Button>
        <Button className="w-full">결제하기</Button>
      </CardFooter>
    </Card>
  ),
};

export const LoadingState: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <div className="h-7 w-1/2 bg-muted animate-pulse rounded" />
        <div className="h-4 w-3/4 bg-muted animate-pulse rounded mt-2" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="h-4 w-full bg-muted animate-pulse rounded" />
          <div className="h-4 w-full bg-muted animate-pulse rounded" />
          <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
        </div>
      </CardContent>
    </Card>
  ),
};

export const WithList: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>할 일 목록</CardTitle>
        <CardDescription>오늘의 주요 태스크</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Checkbox label={"프로젝트 기획안 작성"} />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox label={"디자인 시스템 업데이트"} />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox label={"팀 미팅 준비"} />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" className="w-full">
          새로운 태스크 추가
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Notification: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-base">시스템 알림</CardTitle>
          </div>
          <Button variant="ghost" className="h-8 w-8 p-0">
            ×
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm">
          시스템 업데이트가 완료되었습니다. 변경사항을 확인해주세요.
        </p>
      </CardContent>
      <CardFooter>
        <CardDescription className="text-sm pt-1">방금 전</CardDescription>
      </CardFooter>
    </Card>
  ),
};
