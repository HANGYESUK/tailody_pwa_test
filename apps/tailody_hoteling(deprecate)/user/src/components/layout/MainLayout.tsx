import React from "react";
import { DefaultLayout, Header } from "@repo/ui";
import { useHeaderStore } from "@/stores/headerData.ts";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerProps = useHeaderStore((state) => state.headerData);
  const isHeaderShow = useHeaderStore((state) => state.isHeaderShow);

  return (
    <div className="flex flex-col w-full h-full ">
      {isHeaderShow && (
        <Header {...headerProps} className="flex-shrink-0 h-[52px]" />
      )}
      <DefaultLayout
        isMobile={true}
        className={`${isHeaderShow ? "pt-16 pb-6" : "m-4"}`}
      >
        {children}
      </DefaultLayout>
    </div>
  );
}
