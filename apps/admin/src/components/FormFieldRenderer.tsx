import React, { ReactElement } from "react";
import {
  Input,
  InputProps,
  Select,
  SelectProps,
  DateInput,
  DateInputProps,
} from "../../../../packages/ui/src";

type InputType = "input" | "select" | "Date";
type ConfigType = InputProps | SelectProps | DateInputProps;

interface RenderInputByTypeProps {
  title: string;
  type: InputType;
  config: ConfigType;
}

/**
 * 입력 타입에 따라 적절한 입력 컴포넌트를 렌더링하는 유틸 컴포넌트
 */
const FormFieldRenderer = ({
  title,
  type,
  config,
}: RenderInputByTypeProps): ReactElement => {
  switch (type) {
    case "select":
      return (
        <Select
          placeholder={`${title}을 선택해 주세요.`}
          {...(config as SelectProps)}
        />
      );
    case "input":
      return (
        <Input
          placeholder={`${title}을 입력해 주세요.`}
          {...(config as InputProps)}
        />
      );
    case "Date":
      return (
        <DateInput
          placeholder={`날짜를 입력해 주세요.`}
          {...(config as DateInputProps)}
        />
      );
    default:
      return <></>;
  }
};

export default FormFieldRenderer;
