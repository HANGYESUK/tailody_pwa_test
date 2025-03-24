import { Button, Check, Text } from "@repo/ui";
import { useNavigate } from "react-router-dom";

const SignUpComplete = () => {
  const navigate = useNavigate();
  return (
    <div
      className={"flex flex-col justify-center items-center w-full mt-[60%]"}
    >
      <div>
        <Check className="h-20 w-35 text-success-500" />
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
          <Button onClick={() => navigate("/login")} size={"lg"}>
            로그인 하러가기
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SignUpComplete;
