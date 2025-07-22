import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Camera,
  Share,
  Trash,
  User,
  Settings,
  LogOut,
  Plus,
  MoreHorizontal,
  Edit,
  Copy,
  Download,
} from "lucide-react";
import { Button } from "../../common";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "../../common/dropDown-menu";

const meta: Meta<typeof DropdownMenu> = {
  title: "UI/DropdownMenu",
  component: DropdownMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "드롭다운 메뉴 컴포넌트는 트리거 요소를 클릭했을 때 나타나는 메뉴 목록을 제공합니다. 사용자 메뉴, 액션 메뉴 등 다양한 용도로 사용할 수 있습니다.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicMenuList = [
  {
    icon: User,
    label: "프로필 보기",
    onClick: () => console.log("프로필 보기 클릭"),
  },
  {
    icon: Settings,
    label: "설정",
    onClick: () => console.log("설정 클릭"),
    shortcut: "⌘,",
  },
  {
    icon: LogOut,
    label: "로그아웃",
    onClick: () => console.log("로그아웃 클릭"),
    variant: "destructive" as const,
  },
];

// 기본 드롭다운 메뉴
const DefaultTemplate = () => {
  return (
    <DropdownMenu
      trigger={
        <Button variant="outline">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      }
      menuList={basicMenuList}
    />
  );
};

export const Default: Story = {
  render: () => <DefaultTemplate />,
};

// 사용자 메뉴
const UserMenuTemplate = () => {
  const userMenuList = [
    {
      icon: User,
      label: "내 프로필",
      onClick: () => console.log("내 프로필 클릭"),
    },
    {
      icon: Settings,
      label: "계정 설정",
      onClick: () => console.log("계정 설정 클릭"),
    },
    {
      icon: LogOut,
      label: "로그아웃",
      onClick: () => console.log("로그아웃 클릭"),
      variant: "destructive" as const,
    },
  ];

  return (
    <DropdownMenu
      trigger={
        <Button variant="ghost" className="h-8 w-8 p-0">
          <User className="h-4 w-4" />
        </Button>
      }
      menuList={userMenuList}
    />
  );
};

export const UserMenu: Story = {
  render: () => <UserMenuTemplate />,
};

// 액션 메뉴
const ActionMenuTemplate = () => {
  const actionMenuList = [
    {
      icon: Edit,
      label: "편집",
      onClick: () => console.log("편집 클릭"),
      shortcut: "⌘E",
    },
    {
      icon: Copy,
      label: "복사",
      onClick: () => console.log("복사 클릭"),
      shortcut: "⌘C",
    },
    {
      icon: Download,
      label: "다운로드",
      onClick: () => console.log("다운로드 클릭"),
      shortcut: "⌘D",
    },
    {
      icon: Trash,
      label: "삭제",
      onClick: () => console.log("삭제 클릭"),
      variant: "destructive" as const,
      shortcut: "⌫",
    },
  ];

  return (
    <DropdownMenu
      trigger={
        <Button variant="outline">
          액션 메뉴
          <MoreHorizontal className="ml-2 h-4 w-4" />
        </Button>
      }
      menuList={actionMenuList}
    />
  );
};

export const ActionMenu: Story = {
  render: () => <ActionMenuTemplate />,
};

// 커스텀 컨텐츠가 있는 드롭다운
const CustomContentTemplate = () => {
  const [bookmarksChecked, setBookmarksChecked] = React.useState(true);
  const [urlsChecked, setUrlsChecked] = React.useState(false);
  const [person, setPerson] = React.useState("pedro");

  return (
    <DropdownMenu trigger={<Button variant="outline">커스텀 메뉴</Button>}>
      <DropdownMenuLabel>내 계정</DropdownMenuLabel>
      <DropdownMenuSeparator />

      <DropdownMenuItem>
        <User className="mr-2 h-4 w-4" />
        <span>프로필</span>
        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuItem>
        <Settings className="mr-2 h-4 w-4" />
        <span>설정</span>
        <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuCheckboxItem
        checked={bookmarksChecked}
        onCheckedChange={setBookmarksChecked}
      >
        북마크 표시
      </DropdownMenuCheckboxItem>

      <DropdownMenuCheckboxItem
        checked={urlsChecked}
        onCheckedChange={setUrlsChecked}
      >
        전체 URL 표시
      </DropdownMenuCheckboxItem>

      <DropdownMenuSeparator />

      <DropdownMenuLabel>팀원</DropdownMenuLabel>
      <DropdownMenuRadioGroup value={person} onValueChange={setPerson}>
        <DropdownMenuRadioItem value="pedro">Pedro</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="colm">Colm</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>

      <DropdownMenuSeparator />

      <DropdownMenuItem className="text-red-600 focus:text-red-700 focus:bg-red-50">
        <LogOut className="mr-2 h-4 w-4" />
        <span>로그아웃</span>
      </DropdownMenuItem>
    </DropdownMenu>
  );
};

export const WithCustomContent: Story = {
  render: () => <CustomContentTemplate />,
};

// 위치 조정 메뉴
const PositionTemplate = () => {
  return (
    <div className="flex gap-4">
      <DropdownMenu
        trigger={<Button variant="outline">상단</Button>}
        side="top"
        menuList={basicMenuList}
      />

      <DropdownMenu
        trigger={<Button variant="outline">우측</Button>}
        side="right"
        menuList={basicMenuList}
      />

      <DropdownMenu
        trigger={<Button variant="outline">하단</Button>}
        side="bottom"
        menuList={basicMenuList}
      />

      <DropdownMenu
        trigger={<Button variant="outline">좌측</Button>}
        side="left"
        menuList={basicMenuList}
      />
    </div>
  );
};

export const WithDifferentPositions: Story = {
  render: () => <PositionTemplate />,
};

// 비활성화된 항목이 있는 메뉴
const DisabledItemsTemplate = () => {
  const menuWithDisabledItems = [
    {
      icon: Edit,
      label: "편집",
      onClick: () => console.log("편집 클릭"),
    },
    {
      icon: Copy,
      label: "복사 (비활성화)",
      onClick: () => console.log("복사 클릭"),
      disabled: true,
    },
    {
      icon: Download,
      label: "다운로드",
      onClick: () => console.log("다운로드 클릭"),
    },
    {
      icon: Trash,
      label: "삭제 (비활성화)",
      onClick: () => console.log("삭제 클릭"),
      disabled: true,
      variant: "destructive" as const,
    },
  ];

  return (
    <DropdownMenu
      trigger={<Button variant="outline">비활성화 항목 포함</Button>}
      menuList={menuWithDisabledItems}
    />
  );
};

export const WithDisabledItems: Story = {
  render: () => <DisabledItemsTemplate />,
};

// 아이콘 없는 메뉴
const NoIconTemplate = () => {
  const noIconMenuList = [
    {
      label: "홈",
      onClick: () => console.log("홈 클릭"),
    },
    {
      label: "소개",
      onClick: () => console.log("소개 클릭"),
    },
    {
      label: "서비스",
      onClick: () => console.log("서비스 클릭"),
    },
    {
      label: "연락처",
      onClick: () => console.log("연락처 클릭"),
    },
  ];

  return (
    <DropdownMenu
      trigger={<Button variant="outline">아이콘 없는 메뉴</Button>}
      menuList={noIconMenuList}
    />
  );
};

export const WithoutIcons: Story = {
  render: () => <NoIconTemplate />,
};
