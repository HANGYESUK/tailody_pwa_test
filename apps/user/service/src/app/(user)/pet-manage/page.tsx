"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import PetCard from "@/app/(user)/pet-manage/components/PetCard";
import PetForm, {
  PetFormType,
} from "@/app/(user)/pet-manage/components/PetForm";

export default function PetManage() {
  const router = useRouter();

  const [isPetModal, setIsPetModal] = useState<{
    type: "register" | "modified";
    isOpen: boolean;
    formData?: PetFormType;
  }>({
    type: "register",
    isOpen: false,
  });

  useHeaderUpdate({
    showBack: false,
    title: "반려동물 관리",
    handleBack: () => router.back(),
  });

  if (isPetModal.isOpen) {
    return (
      <PetForm
        {...isPetModal}
        onClose={() => setIsPetModal({ type: "register", isOpen: false })}
      />
    );
  }

  return (
    <article className="flex flex-1 flex-col items-center justify-between">
      <section className="flex flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          <div className="flex justify-end">
            <Button
              className={"w-100 p-0 font-bold"}
              variant={"ghost"}
              type="button"
              onClick={() => setIsPetModal({ type: "register", isOpen: true })}
            >
              추가
            </Button>
          </div>
          <div className="flex flex-col gap-2">
            <PetCard />
          </div>
        </div>
      </section>
    </article>
  );
}
