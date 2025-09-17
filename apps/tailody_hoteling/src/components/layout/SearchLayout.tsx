import React, { FormEvent, ReactNode } from "react";
import {
  Button,
  DateInputProps,
  InputProps,
  SelectProps,
  Text,
} from "@repo/ui";
import FormFieldRenderer from "../common/forms/FormFieldRenderer.tsx";

interface SearchLayoutProps {
  /**
   * 검색어 상태
   */
  searchQueryProps: {
    [key: string]: {
      label?: string;
      type?: "input" | "select" | "Date";
      config?: InputProps | SelectProps | DateInputProps;
      render?: () => ReactNode;
    };
  };

  /**
   * 검색 제출 핸들러
   */
  onSubmit: (e: FormEvent) => void;

  /**
   * 검색 초기화 핸들러
   */
  onReset: () => void;

  /**
   * 검색 폼 내부에 들어갈 컨텐츠
   */
  children?: ReactNode;
}

/**
 * 검색 폼의 레이아웃 컴포넌트
 */
const SearchLayout = ({
  searchQueryProps,
  onSubmit,
  onReset,
  children,
}: SearchLayoutProps) => {
  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl shadow-sm mb-6">
      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-2 items-center p-4"
      >
        <div className="w-full grid grid-cols-1 gap-4 mb-4">
          <div className="grid grid-cols-2 gap-4 text-left">
            {Object.entries(searchQueryProps).map(([key, data]) => (
              <div className="flex flex-col gap-2">
                <Text className={"font-semibold text-gray-700"}>
                  {data.label}
                </Text>
                {data.render
                  ? data.render()
                  : !!data.type &&
                    !!data.label &&
                    !!data.config && (
                      <FormFieldRenderer
                        title={data.label}
                        type={data.type}
                        config={data.config}
                      />
                    )}
              </div>
            ))}
            {children}
          </div>
        </div>

        <div className="w-1/5 flex justify-end gap-2 mt-4">
          <Button type="submit" className={"rounded-md"} size={"sm"}>
            검색
          </Button>
          <Button
            onClick={onReset}
            variant="secondary"
            size={"sm"}
            className="rounded-md "
          >
            초기화
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SearchLayout;
