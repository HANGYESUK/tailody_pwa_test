import React from "react";
import { DefaultLayout, Header } from "@repo/ui";
import { useHeaderStore } from "@/stores/headerStore.ts";

export default function CustomerContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerProps = useHeaderStore((state) => state.headerData);
  const isHeaderShow = useHeaderStore((state) => state.isHeaderShow);

  return (
    <DefaultLayout
      className={"justify-center customer-content"}
      isMobile={true}
    >
      <div className="flex flex-col w-full h-full">
        {isHeaderShow && <Header {...headerProps} variant={"mobile"} />}
        <div className={`${isHeaderShow ? "pt-12" : ""} mx-6 my-4 h-full`}>
          {children}
        </div>
      </div>
    </DefaultLayout>
  );
}
