import { ReactNode } from "react";
import { Text } from "../../../../../packages/ui/src";

interface FunctionLayoutProps {
  /**
   * 기능 섹션 제목
   */
  title: string;

  /**
   * 기능 섹션 설명 (선택사항)
   */
  description?: string;

  /**
   * 레이아웃 내부에 들어갈 컨텐츠
   */
  children?: ReactNode;
}

/**
 * 특정 기능들을 담은 UI의 레이아웃 컴포넌트
 */
const FunctionLayout = ({
  title,
  description,
  children,
}: FunctionLayoutProps) => {
  return (
    <section className="w-full flex justify-between items-center my-4">
      <div className="flex items-center gap-2 p-4">
        <Text variant={"label"}>{title}</Text>
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
      <div className="flex gap-2 p-4">{children}</div>
    </section>
  );
};

export default FunctionLayout;
