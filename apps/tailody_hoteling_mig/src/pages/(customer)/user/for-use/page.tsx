import { Card, Text } from "@repo/ui";
import React, { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPetList } from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { House } from "lucide-react";
import { navigate } from "@storybook/addon-links";
import { useNavigate } from "react-router";

const SKELETON_ARR = [0, 1, 2, 3, 4];

const CustomerForUsePage = () => {
  // TODO HotFix 코드로 리팩터링 필수(PetForm에서도 useHeader 실행 하고 있음)
  useHeader({ showBack: true, title: "이용 신청하기" });

  const navigate = useNavigate();

  const {
    data: res,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["getPetList"],
    queryFn: () => getPetList({}),
  });

  const petList = useMemo(() => {
    return res?.data || [];
  }, [res]);

  useEffect(() => {
    refetch();
  }, []);

  return (
    <article className="flex flex-1 flex-col items-center justify-between mb-6">
      <section className="w-full flex flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          {isLoading ? (
            SKELETON_ARR.map((item) => (
              <Card key={item} className={"w-full"} isLoading={true} />
            ))
          ) : petList.length > 0 ? (
            petList.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-start p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                onClick={() =>
                  navigate(`/customer/for-use/detail?id=${item.id}`)
                }
              >
                <div className="flex flex-1 items-center justify-start gap-6">
                  <div>
                    <House width={35} height={35} />
                  </div>
                  <div>
                    <div
                      className={
                        "flex flex-col items-center justify-start gap-2"
                      }
                    >
                      <Text variant="label">{item.name}</Text>
                      <Text variant="secondary" size={"sm"}>
                        {item.breed.name}
                      </Text>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <Text variant={"secondary"}>사용가능한 지점이 없습니다.</Text>
          )}
        </div>
      </section>
    </article>
  );
};

export default CustomerForUsePage;
