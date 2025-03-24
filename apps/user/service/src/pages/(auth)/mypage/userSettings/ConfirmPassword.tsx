import { useEffect, useState } from "react";
import { Button, PasswordInput, Text, toastMessage } from "@repo/ui";
import { useNavigate } from "react-router-dom";
import useHeaderUpdate from "@/hook/useHeaderUpdate.ts";
import { useMutation } from "@tanstack/react-query";
import postLogin from "@/api/auth/postLogin.ts";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate.ts";

const ConfirmPasswordPage = () => {
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useHeaderUpdate({
    title: "비밀번호 재설정",
    showBack: true,
    handleBack: () => navigate(-1),
  });

  useBottomNavUpdate({
    isShow: false,
  });

  const { mutateAsync: loginMutate } = useMutation({
    mutationFn: postLogin,
  });

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("아이디가 유효하지 않습니다. 로그아웃 후 다시 시도해 주세요.");
      localStorage.removeItem("userId");
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      navigate("/login");
    } else {
      setUserEmail(userId);
    }
  }, []);

  const handlePasswordConfirm = async () => {
    await loginMutate({
      email: userEmail,
      password: password,
    })
      .then((data) => {
        if (data.success) {
          navigate("/find-password/password-reset");
        } else if (data.message) {
          toastMessage({
            message: data?.message,
            type: "error",
          });
        }
      })
      .catch((err) => {
        alert(err);
      });
  };

  return (
    <article className="flex flex-1 flex-col justify-between">
      <section className="flex flex-col gap-4 self-stretch">
        <div className="flex-1 flex flex-col gap-2 self-stretch">
          <Text variant={"label"}>비밀번호 확인</Text>
          <PasswordInput
            placeholder="비밀번호를 입력해주세요."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </section>

      <Button disabled={!password.trim()} onClick={handlePasswordConfirm}>
        변경
      </Button>
    </article>
  );
};

export default ConfirmPasswordPage;
