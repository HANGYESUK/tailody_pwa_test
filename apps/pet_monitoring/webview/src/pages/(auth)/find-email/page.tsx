import { useState } from "react";
import FoundEmailResult from "./FoundEmailResult";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Button, Input, LoadingComponent, Text, toastMessage } from "@repo/ui";
import { useForm } from "react-hook-form";
import getFindEmail from "@/api/auth/getFindEmail";
import { useMutation } from "@tanstack/react-query";
// import { getFindEmail } from "@repo/api";

type FindEmailForm = {
  name: string;
};

const FindEmailPage = () => {
  useHeaderUpdate({
    showBack: true,
    title: "이메일 찾기",
  });

  const [foundEmails, setFoundEmails] = useState<string[] | null>(null);

  const { register, watch, handleSubmit } = useForm<FindEmailForm>();

  const { mutateAsync: findEmail, isPending } = useMutation({
    mutationFn: getFindEmail,
  });

  const handleVerificationConfirm = async (data: FindEmailForm) => {
    const result = await findEmail({ queryParams: { name: data.name } });

    if (result.success && result.data && result.data.length === 0) {
      toastMessage({ message: "조회된 회원이 없습니다.", type: "warning" });
    } else if (result.data) {
      setFoundEmails(result.data);
    } else if (result.error) {
      toastMessage({ message: result.error, type: "error" });
    }
  };

  if (foundEmails) {
    return <FoundEmailResult findEmails={foundEmails} />;
  }

  return (
    <form
      id={"findEmailForm"}
      onSubmit={handleSubmit(handleVerificationConfirm)}
    >
      {isPending && <LoadingComponent fullScreen={true} />}
      <article className="flex flex-1 flex-col items-center justify-between">
        <section className="flex flex-col gap-4 self-stretch w-full">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이름</Text>
                  <Input
                    placeholder="이름을 입력해 주세요"
                    {...register("name")}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="fixed bottom-0 mb-4 px-4 w-full bg-white">
          <Button
            form={"findEmailForm"}
            disabled={!watch("name")}
            type="submit"
          >
            다음
          </Button>
        </div>
      </article>
    </form>
  );
};

export default FindEmailPage;
