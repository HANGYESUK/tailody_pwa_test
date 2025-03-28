import React from "react";
import { useToggle } from "react-use";
import useHeaderUpdate from "@/hook/useHeaderUpdate.ts";
import { Button, Checkbox, LoadingComponent } from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate.ts";
import { useMutation } from "@tanstack/react-query";
import putWithdraw from "@/api/auth/putWithdraw.ts";
import { useNavigate } from "react-router-dom";

export default function DeleteAccount() {
  const navigate = useNavigate();

  useHeaderUpdate({
    title: "회원 탈퇴",
    showBack: true,
  });

  useBottomNavUpdate({
    isShow: false,
  });

  const [check, setCheck] = useToggle(false);

  const { mutateAsync: userWithdraw, isPending } = useMutation({
    mutationFn: putWithdraw,
    onSuccess: () => {
      navigate("/login");
    },
  });

  return (
    <article className="flex h-full flex-col justify-between">
      {isPending && <LoadingComponent fullScreen={true} />}
      {/* 상단 콘텐츠 영역 */}
      <section className="flex-1">
        <div className="space-y-3 py-4">
          <h2 className="text-lg font-bold">회원탈퇴 안내사항</h2>

          <div className="rounded-xl bg-gray-100 p-4">
            <p className="text-sm text-[#6e6e6e]">
              회원탈퇴 시 보유하고 있던 반려동물 정보스킨봇은 삭제되며 재가입할
              경우에도 복원되지 않습니다.
            </p>
          </div>
        </div>
      </section>

      {/* 하단 고정 영역 */}
      <section className="space-y-4 py-4 mt-auto">
        <div
          className="flex items-center gap-2"
          onClick={() => setCheck(!check)}
        >
          <Checkbox
            checked={check}
            onCheckedChange={(checked) => setCheck(checked)}
            className="mt-0.5"
          />
          <span className="text-sm text-neutral-700">
            안내사항을 확인하였으며 동의합니다.
          </span>
        </div>

        <Button
          disabled={!check}
          variant="outline"
          className="w-full py-3 bg-gray-100 text-gray-500 border-none"
          onClick={async () => await userWithdraw()}
        >
          탈퇴하기
        </Button>
      </section>
    </article>
  );
}
