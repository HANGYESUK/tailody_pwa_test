"use client";
import { Button, Check, Text } from "@repo/ui";
import { useRouter } from "next/navigation";

const Complete = () => {
  const router = useRouter();
  return (
    <div
      className={"flex flex-col justify-center items-center w-full mt-[60%]"}
    >
      <div>
        <Check className="h-20 w-35 text-success-500" />
      </div>
      <div className="mt-2 mb-4">
        <Text variant={"label"} className={"text-[25px]"}>
          재설정 링크가 발송 되었습니다.
        </Text>
      </div>
      <div>
        <Text className={"font-semibold"}>
          재설정 링크를 통해 비밀번호를 재설정 해주세요.
        </Text>
      </div>
      <div className="fixed bottom-0 mb-4 px-4 w-full bg-white">
        <div className={"flex flex-col justify-center items-center gap-4"}>
          <Button onClick={() => router.push("/login")} size={"lg"}>
            로그인 하러가기
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Complete;
