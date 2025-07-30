import { Button } from "@repo/ui";
import { useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import { useEffect } from "react";

const InitPage = () => {
  const navigate = useNavigate();
  const { updateHeaderShow } = useHeader();
  useEffect(() => {
    updateHeaderShow(false);
  }, []);
  return (
    <div className="flex flex-col w-full items-center justify-center gap-6 pt-16 pb-6 px-4">
      <Button size={"lg"} onClick={() => navigate("/customer/login")}>
        고객 로그인
      </Button>

      <Button
        variant={"outline"}
        size={"lg"}
        onClick={() => navigate("/manager/login")}
      >
        매니저 로그인
      </Button>
    </div>
  );
};

export default InitPage;
