import { Button, Text } from "@repo/ui";
import { useNavigate } from "react-router-dom";
import useHeader from "@/hook/useHeader.ts";
import { useEffect } from "react";
import { CircleCheck } from "lucide-react";

const CustomerSignUpComplete = () => {
  const navigate = useNavigate();

  const { updateHeaderShow } = useHeader();

  useEffect(() => {
    updateHeaderShow(false);
  }, [updateHeaderShow]);

  return (
    <div
      className={
        "flex flex-col justify-center items-center w-full h-full pb-20"
      }
    >
      <div>
        <CircleCheck className="text-primary" size={100} />
      </div>
      <div className="mt-2 mb-4">
        <Text variant={"label"} className={"text-[25px]"}>
          회원가입이 완료 되었습니다!
        </Text>
      </div>
      <div>
        <Text className={"font-semibold"}>
          tailody에 가입해 주셔서 감사합니다.
        </Text>
      </div>
      <div>
        <Text className={"font-semibold"}>좋은 서비스로 보답 하겠습니다.</Text>
      </div>
      <div className="fixed bottom-0 mb-4 px-4 w-full bg-white">
        <div className={"flex flex-col justify-center items-center gap-4"}>
          {/*<Button*/}
          {/*  variant={"secondary"}*/}
          {/*  size={"lg"}*/}
          {/*  onClick={() => router.push("/")}*/}
          {/*>*/}
          {/*  랜딩페이지로 이동*/}
          {/*</Button>*/}
          <Button onClick={() => navigate("/customer/home")} size={"lg"}>
            대시보드 화면으로 이동
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerSignUpComplete;
