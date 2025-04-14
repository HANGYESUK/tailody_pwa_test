import { ReactNode } from "react";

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
    <section className="w-full flex justify-between items-center mb-6">
      <div className="flex gap-2 p-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
      <div className="flex gap-2 p-4">{children}</div>
    </section>
  );
};

export default FunctionLayout;
