import React, { useEffect, useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Button, Text } from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate.ts";

interface ReportDetailProps {
  reportId: string;
  reportName: string;
  tags: string[];
  reportPdfUrl: string;
  onClose: () => void;
}

const ReportDetail = ({
  reportId,
  reportName,
  tags,
  reportPdfUrl,
  onClose,
}: ReportDetailProps) => {
  const [containerHeight, setContainerHeight] = useState(400);

  // 디바이스 화면 비율에 따라 높이 계산
  useEffect(() => {
    const updateHeight = () => {
      // 화면 높이의 60%로 설정 (필요에 따라 비율 조정)
      const screenHeight = window.innerHeight;
      setContainerHeight(screenHeight * 0.6);
    };

    // 초기 높이 설정
    updateHeight();

    // 화면 크기 변경 시 높이 업데이트
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  // Set header configuration
  useHeaderUpdate({
    showBack: true,
    title: "보고서 상세",
    handleBack: () => onClose(),
  });

  useBottomNavUpdate({
    isShow: false,
  });

  // Mock report data - in a real app, you would fetch this from an API
  const report = {
    id: "1",
    title: "댕댕이의 하우스_2주차_복합보고서",
    tags: ["온도관련", "습도관련", "소음관련", "미세먼지 상태"],
    loading: false,
    error: true,
  };

  // PDF 다운로드 처리 함수
  const handleDownload = () => {
    // PDF 다운로드 링크 생성 및 클릭
    const link = document.createElement("a");
    link.href = reportPdfUrl;
    link.download = `${reportName || "report"}.pdf`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert("다운로드를 시작합니다.");
  };

  return (
    <div className="flex flex-col h-full px-4 bg-white">
      {/* Title */}
      <div className="mt-4">
        <Text className={"font-semibold text-lg"}>제목</Text>
        <Text variant={"secondary"} className="block font-semibold mt-1 ml-2">
          {reportName}
        </Text>
      </div>

      {/* Environment Data */}
      {/*TODO 기획 후 추가 예정 25.03.24*/}
      {/*<div className="mt-6">*/}
      {/*<h2 className="font-semibold text-lg">환경 데이터</h2>*/}
      {/*<div className="flex flex-wrap gap-2 mt-2 ml-2">*/}
      {/*  {tags.map((option) => (*/}
      {/*    <Badge*/}
      {/*      key={option}*/}
      {/*      variant={report.tags.includes(option) ? "default" : "outline"}*/}
      {/*      className="cursor-pointer py-1 px-2 font-bold"*/}
      {/*    >*/}
      {/*      {option}*/}
      {/*    </Badge>*/}
      {/*  ))}*/}
      {/*</div>*/}
      {/*</div>*/}

      {/* Report Container */}
      <div className="mt-6 flex-1 flex flex-col">
        <div
          className="border border-gray-200 rounded-lg flex-1 flex items-center justify-center overflow-hidden"
          style={{ height: containerHeight }}
        >
          {report.loading ? (
            <p>로딩 중...</p>
          ) : report.error ? (
            <iframe
              src={`${reportPdfUrl}#page=1&toolbar=1&navpanes=0&scrollbar=0&view=FitH`}
              title="PDF 미리보기"
              className="w-full"
              style={{ border: "none", height: containerHeight }}
              allow="fullscreen"
            ></iframe>
          ) : (
            <div>보고서 내용</div>
          )}
        </div>
      </div>

      {/* Download Button - 하단에 고정 */}
      <div className="my-4 mt-auto">
        <Button onClick={handleDownload}>다운로드</Button>
      </div>
    </div>
  );
};

export default ReportDetail;
