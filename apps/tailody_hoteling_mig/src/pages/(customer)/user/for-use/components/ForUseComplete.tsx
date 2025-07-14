import { Button, Text } from "@repo/ui";
import { useNavigate } from "react-router-dom";
import useHeader from "@/hook/useHeader.ts";
import { useEffect } from "react";
import { CircleCheck } from "lucide-react";

const CustomerForUseCompletePage = () => {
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
        <Text size={"2xl"} bold>
          이용신청이 완료 되었습니다!
        </Text>
      </div>
      <div>
        <Text variant={"secondary"} className={"font-semibold"}>
          {`요청 내역는 `}
          <br />
          {`이용 정보 > 사용자 관리 에서 확인하실 수 있습니다.`}
        </Text>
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
            대시보드로 가기
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerForUseCompletePage;
