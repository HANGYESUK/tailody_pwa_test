import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoCalendarOutline } from "react-icons/io5";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardTitle,
  DateInput,
  Input,
  Text,
} from "@repo/ui";
import { useQuery } from "@tanstack/react-query";
import getReports from "@/api/report/getReports.ts";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate.ts";
import ReportDetail from "@/pages/(user)/report/detail/page.tsx";
import PetCard from "@/pages/(user)/pet-manage/components/PetCard.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

const ReportListPage: React.FC = () => {
  const navigate = useNavigate();

  // State for dropdown visibility
  const [animalExpanded, setAnimalExpanded] = useState(true);
  const [typeExpanded, setTypeExpanded] = useState(false);
  const [environmentDataExpanded, setEnvironmentDataExpanded] = useState(false);

  const [selectedReport, setSelectedReport] = useState<{
    reportId: string;
    reportName: string;
    reportPdfUrl: string;
    tags: string[];
  }>();

  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());

  const [selectedEnvironment, setSelectedEnvironment] =
    useState<string>("dust");

  const [reportTitle, setReportTitle] = useState<string>("댕댕이의 보고서");

  useBottomNavUpdate({
    isShow: false,
  });

  const { data: reportList, isLoading } = useQuery({
    queryKey: ["getReports"],
    queryFn: getReports,
  });

  const formatTimestamp = (timestamp: string) => {
    // 타임스탬프 파싱
    const date = new Date(timestamp);

    // 연, 월, 일, 시, 분 추출
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    // 원하는 형식으로 조합
    return `${year}-${month}-${day}-${hours}:${minutes}`;
  };

  // Environment data filter options
  const environmentOptions = [
    { label: "온도 데이터", value: "temperature" },
    { label: "습도 데이터", value: "humidity" },
    { label: "소음 데이터", value: "noise" },
    { label: "미세먼지 데이터", value: "dust" },
  ];

  // Animal options (would likely be from API in real app)
  const animalOptions = [
    { label: "강아지", value: "dog" },
    { label: "고양이", value: "cat" },
    { label: "햄스터", value: "hamster" },
  ];

  // Mock report data
  const reports = [
    {
      id: 1,
      title: "댕댕이의 하우스_2주차_복합보고서",
      date: "2024.12.12",
      tags: ["온도관련", "습도관련", "미세먼지관련", "소음관련"],
    },
    {
      id: 2,
      title: "댕댕이의 하우스_3주차_복합보고서",
      date: "2024.12.12",
      tags: ["온도관련", "습도관련", "미세먼지관련", "소음관련"],
    },
    {
      id: 3,
      title: "뽕숭이의 하우스_2주차_온도,습도보고서",
      date: "2024.12.12",
      tags: ["온도관련", "습도관련"],
    },
    {
      id: 4,
      title: "뽕숭이의 하우스_3주차_소음보고서",
      date: "2024.12.12",
      tags: ["소음관련"],
    },
  ];

  // Set header configuration
  useHeaderUpdate({
    showBack: true,
    title: "보고서 목록",
    handleBack: () => navigate(-1),
  });

  // Handle environment filter selection
  const handleEnvironmentSelect = (value: string) => {
    setSelectedEnvironment(value);
  };

  if (selectedReport) {
    return <ReportDetail {...selectedReport} />;
  }

  return (
    <div className="flex flex-col h-full">
      {/* Animal Filter */}
      <div className="mb-4">
        <div
          className="flex items-center justify-between py-2 cursor-pointer"
          onClick={() => setAnimalExpanded(!animalExpanded)}
        >
          <span className="font-medium">검색 </span>
          <IoIosArrowDown
            className={`transition-transform ${animalExpanded ? "rotate-180" : ""}`}
          />
        </div>

        {animalExpanded && (
          <div className="mt-2 flex items-center gap-2">
            <Input
              placeholder="검색어를 입력하세요."
              className="w-full rounded-xl border border-neutral-100"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
            />
            <Button className={"w-[115px]"}>검색</Button>
          </div>
        )}
      </div>

      {/* Date Filter */}
      <div className="mb-4">
        <div
          className="flex items-center justify-between py-2 cursor-pointer"
          onClick={() => setTypeExpanded(!typeExpanded)}
        >
          <span className="font-medium">날짜</span>
          <IoIosArrowDown
            className={`transition-transform ${typeExpanded ? "rotate-180" : ""}`}
          />
        </div>

        {typeExpanded && (
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1">
                <DateInput
                  placeholder={"2025.01.23"}
                  onSelectDate={(date) =>
                    date ? setStartDate(date) : undefined
                  }
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <IoCalendarOutline className="text-gray-400" />
                </span>
              </div>

              <span className="text-gray-400">~</span>

              <div className="relative flex-1">
                <DateInput
                  placeholder={"2025.01.23"}
                  onSelectDate={(date) => (date ? setEndDate(date) : undefined)}
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <IoCalendarOutline className="text-gray-400" />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Environment Data Filter */}
      <div className="mb-4">
        <div
          className="flex items-center justify-between py-2 cursor-pointer"
          onClick={() => setEnvironmentDataExpanded(!environmentDataExpanded)}
        >
          <span className="font-medium">환경 데이터</span>
          <IoIosArrowDown
            className={`transition-transform ${environmentDataExpanded ? "rotate-180" : ""}`}
          />
        </div>

        {environmentDataExpanded && (
          <div className="flex flex-wrap gap-2 mt-2">
            {environmentOptions.map((option) => (
              <Badge
                key={option.value}
                variant={
                  selectedEnvironment === option.value ? "default" : "outline"
                }
                className="cursor-pointer py-1 px-2 font-bold"
                onClick={() => handleEnvironmentSelect(option.value)}
              >
                {option.label}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Reports List */}
      <div className="mt-2 mb-6 space-y-3 flex flex-col items-center gap-3">
        {isLoading ? (
          SKELETON_ARR.map((item) => (
            <Card key={item} skeletonProps={{ height: 82 }} isLoading={true} />
          ))
        ) : reportList?.data?.length && reportList?.data?.length > 0 ? (
          reportList.data.map((item) => (
            <Card
              key={item.id}
              className="w-full border border-gray-200 rounded-xl"
              onClick={() =>
                setSelectedReport({
                  reportId: item.id,
                  tags: ["온도상태", "습도상태", "소음상태", "미세먼지 상태"],
                  reportName: item.displayName,
                  reportPdfUrl: item.downloadUrl,
                })
              }
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <CardTitle className="text-base font-medium text-black">
                    {item.displayName}
                  </CardTitle>
                  <Text className="text-xs text-gray-500">
                    {formatTimestamp(item.createdAt)}
                  </Text>
                </div>
                <div className="flex flex-wrap gap-1">
                  {reports[0].tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="bg-gray-100 text-xs text-gray-500 px-2 py-0"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Text className="text-center text-neutral-500">알림이 없습니다.</Text>
        )}
      </div>
    </div>
  );
};

export default ReportListPage;
