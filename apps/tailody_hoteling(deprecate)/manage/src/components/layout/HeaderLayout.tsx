import { ReactNode } from "react";
import { Text } from "@repo/ui";

interface HeaderProps {
  /**
   * 페이지 제목
   */
  title?: string;

  /**
   * 페이지 설명 (선택사항)
   */
  description?: string;

  /**
   * 우측 영역에 들어갈 컴포넌트 (선택사항)
   */
  rightArea?: ReactNode;
}

/**
 * 최상단의 페이지 이름과 관리자 정보를 보여주는 헤더 컴포넌트
 */
const HeaderLayout = ({ title = "", description, rightArea }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
      <div className="flex-1 flex items-center gap-2">
        <Text variant={"label"}>{title}</Text>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
      {rightArea && (
        <div className="flex-1 flex items-center justify-end">{rightArea}</div>
      )}
    </header>
  );
};

export default HeaderLayout;
