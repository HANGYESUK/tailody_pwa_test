import { FieldErrors, FieldValues } from "react-hook-form";
import { StatusProps } from "@repo/ui";

type InputErrorProps<TFormValues extends FieldValues> = {
  formError: FieldErrors<TFormValues>;
};

export function inputErrorParser<TFormValues extends FieldValues>({
  formError,
}: InputErrorProps<TFormValues>) {
  const getInputError = (name: keyof TFormValues): StatusProps | undefined => {
    if (formError[name]) {
      return {
        type: "error",
        message: formError[name]?.message?.toString() || "",
      };
    }
  };

  return { getInputError };
}
