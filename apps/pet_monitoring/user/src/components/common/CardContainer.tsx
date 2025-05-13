import React, { ReactNode } from "react";
import { Card, CardContent } from "@repo/ui";

interface CardContainerProps {
  /**
   * 카드 내부에 표시될 콘텐츠
   */
  children: ReactNode;

  /**
   * 로딩 상태 표시 여부
   * @default false
   */
  isLoading?: boolean;

  /**
   * 카드 제목 (선택사항)
   */
  title?: string;

  /**
   * 카드 상단에 추가할 액션 버튼이나 요소
   */
  headerAction?: ReactNode;

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 카드 내부 콘텐츠에 적용할 CSS 클래스
   */
  contentClassName?: string;

  /**
   * 카드 클릭 이벤트 핸들러
   */
  onClick?: () => void;
}

/**
 * 애플리케이션 전반에서 사용할 수 있는 공통 카드 컨테이너 컴포넌트
 */
const CardContainer: React.FC<CardContainerProps> = ({
  children,
  isLoading = false,
  title,
  headerAction,
  className = "",
  contentClassName = "p-4",
  onClick,
}) => {
  return (
    <Card
      className={`bg-neutral-100 border border-neutral-100 rounded-xl shadow-sm w-full ${className}`}
      isLoading={isLoading}
      onClick={onClick}
    >
      {(title || headerAction) && (
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          {title && <h3 className="text-base font-medium">{title}</h3>}
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}

      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  );
};

export default CardContainer;
