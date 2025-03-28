import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoCalendarOutline } from "react-icons/io5";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  CardContent,
  CardTitle,
  DateInput,
  Input,
  Text,
} from "@repo/ui";
import { useInfiniteQuery } from "@tanstack/react-query";
import getReports from "@/api/report/getReports.ts";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate.ts";
import ReportDetail from "@/pages/(user)/report/detail/page.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

// 선택된 보고서 인터페이스 정의
interface SelectedReport {
  reportId: string;
  reportName: string;
  reportPdfUrl: string;
  tags: string[];
}

interface ReportItem {
  id: string;
  displayName: string;
  downloadUrl: string;
  userId: string;
  startDate: string;
  endDate: string;
  nodeName: string;
  retentionEndDate: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const ReportListPage: React.FC = () => {
  const navigate = useNavigate();
  const PAGE_SIZE = 10;

  // Set default dates - today and one week ago
  const today = new Date();
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(today.getDate() - 7);

  // State for dropdown visibility
  const [searchTitleExpanded, setSearchTitleExpanded] = useState(true);
  const [typeExpanded, setTypeExpanded] = useState(false);

  const [selectedReport, setSelectedReport] = useState<
    SelectedReport | undefined
  >(undefined);

  // 검색 조건 변경 시 사용할 상태
  const [searchParams, setSearchParams] = useState({
    reportTitle: "",
    startDate: oneWeekAgo,
    endDate: today,
  });

  // 날짜 입력 필드 상태 관리
  const [dateInputState, setDateInputState] = useState({
    startDateSelected: true, // 초기값이 설정되어 있으므로 true로 시작
    endDateDisabled: false, // 초기값이 설정되어 있으므로 false로 시작
  });

  // Set header configuration
  useHeaderUpdate({
    showBack: true,
    title: "보고서 목록",
    handleBack: () => navigate(-1),
  });

  useBottomNavUpdate({
    isShow: false,
  });

  // 날짜를 원하는 형식으로 변환하는 함수
  const formatDateForUrl = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}T00:00:00`;
  };

  // Build URL parameters based on current states
  const buildUrl = useCallback(
    (page: number) => {
      const queryParts: string[] = [];

      // 검색 파라미터 추가
      if (searchParams.reportTitle) {
        queryParts.push(
          `reportTitle=${encodeURIComponent(searchParams.reportTitle)}`,
        );
      }

      if (searchParams.startDate) {
        queryParts.push(
          `startDate=${formatDateForUrl(searchParams.startDate)}`,
        );
      }

      if (searchParams.endDate) {
        queryParts.push(`endDate=${formatDateForUrl(searchParams.endDate)}`);
      }

      // 페이지네이션 파라미터 추가
      queryParts.push(`page=${page}`);
      queryParts.push(`size=${PAGE_SIZE}`);

      return queryParts.length > 0 ? `?${queryParts.join("&")}` : "";
    },
    [searchParams],
  );

  // 쿼리 키 생성 - 검색 파라미터 변경 시 새로운 키 생성
  const queryKey = useMemo(
    () => [
      "infiniteReports",
      searchParams.startDate.toISOString(),
      searchParams.endDate.toISOString(),
    ],
    [searchParams.startDate, searchParams.endDate],
  );

  // useInfiniteQuery를 사용하여 무한 스크롤 구현
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    refetch,
  } = useInfiniteQuery({
    queryKey,
    queryFn: async ({ pageParam = 0 }) => {
      const url = buildUrl(pageParam);
      console.log("Fetching with URL:", url);
      const response = await getReports(url);
      return response.data;
    },
    getNextPageParam: (lastPage) => {
      // 마지막 페이지인지 확인 및 다음 페이지 계산
      if (lastPage) {
        return lastPage?.last ? undefined : lastPage.pageNumber + 1;
      }
    },
    initialPageParam: 0,
  });

  // 모든 보고서 데이터를 평탄화하여 하나의 배열로 만들기
  const allReports = useMemo(() => {
    if (!data) return [];
    return data.pages.flatMap((page) => page?.content || []);
  }, [data]);

  // 스크롤 이벤트 및 스크롤 감지용 ref
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Intersection Observer를 사용하여 스크롤 끝 감지
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // 감지 대상이 화면에 보이는 경우
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null, // viewport 기준
        rootMargin: "0px 0px 100px 0px", // 하단 100px 전에 감지
        threshold: 0.1, // 10% 이상 보이면 감지
      },
    );

    // 관찰 대상 설정
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      // 컴포넌트 언마운트 또는 의존성 변경 시 관찰 중지
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  // Handle form submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 검색 버튼 클릭 시 쿼리 무효화하고 첫 페이지부터 다시 데이터 불러오기
    refetch();
  };

  const formatTimestamp = (timestamp: string) => {
    // Parse timestamp
    const date = new Date(timestamp);

    // Extract year, month, day, hour, and minute
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    // Format in desired way
    return `${year}-${month}-${day}-${hours}:${minutes}`;
  };

  // Mock report data for tags
  const reportTags = ["온도상태", "습도상태", "소음상태", "미세먼지 상태"];

  if (selectedReport) {
    return (
      <ReportDetail
        {...selectedReport}
        onClose={() => setSelectedReport(undefined)}
      />
    );
  }

  // DateInput에서 날짜를 선택했을 때 호출되는 함수
  const handleStartDateSelect = (date: Date | undefined) => {
    if (date) {
      // startDate를 업데이트
      setSearchParams((prev) => {
        // 만약 선택한 startDate가 현재 endDate보다 이후라면 endDate도 함께 업데이트
        if (prev.endDate && date > prev.endDate) {
          return {
            ...prev,
            startDate: date,
            endDate: date, // endDate를 startDate와 동일하게 설정
          };
        }
        return {
          ...prev,
          startDate: date,
        };
      });

      // startDate가 선택되었으므로 endDate 활성화
      setDateInputState({
        startDateSelected: true,
        endDateDisabled: false,
      });
    }
  };

  const handleEndDateSelect = (date: Date | undefined) => {
    if (date) {
      // endDate는 startDate 이전 날짜를 선택할 수 없음
      if (date >= searchParams.startDate) {
        setSearchParams((prev) => {
          return {
            ...prev,
            endDate: date,
          };
        });
      }
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search Form */}
      <form id={"reportSearchForm"} onSubmit={handleSearch}>
        <div className="mb-4">
          <div
            className="flex items-center justify-between py-2 cursor-pointer"
            onClick={() => setSearchTitleExpanded(!searchTitleExpanded)}
          >
            <span className="font-medium">검색 </span>
            <IoIosArrowDown
              className={`transition-transform ${searchTitleExpanded ? "rotate-180" : ""}`}
            />
          </div>

          {searchTitleExpanded && (
            <div className="mt-2 flex items-center gap-2">
              <Input
                placeholder="검색어를 입력하세요."
                className="w-full rounded-xl border border-neutral-100"
                value={searchParams.reportTitle}
                onChange={(e) =>
                  setSearchParams((prev) => {
                    return {
                      ...prev,
                      reportTitle: e.target.value,
                    };
                  })
                }
              />
              <Button
                type="submit"
                className={"w-[115px]"}
                onClick={handleSearch}
              >
                검색
              </Button>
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
                    placeholder={"시작 날짜"}
                    initialValue={searchParams.startDate}
                    onSelectDate={handleStartDateSelect}
                    maxDate={searchParams.endDate} // startDate는 endDate 이후 값 선택 불가능
                  />
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <IoCalendarOutline className="text-gray-400" />
                  </span>
                </div>

                <span className="text-gray-400">~</span>

                <div className="relative flex-1">
                  <DateInput
                    placeholder={"종료 날짜"}
                    initialValue={searchParams.endDate}
                    onSelectDate={handleEndDateSelect}
                    minDate={searchParams.startDate} // endDate는 startDate 이전 값 선택 불가능
                    disabled={dateInputState.endDateDisabled} // startDate가 선택되어야 선택 가능
                  />
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <IoCalendarOutline className="text-gray-400" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reports List */}
        <div className="mt-2 mb-6 space-y-3 flex flex-col items-center gap-3">
          {isLoading ? (
            // Show skeletons on initial load
            SKELETON_ARR.map((item) => (
              <Card
                key={item}
                skeletonProps={{ height: 82 }}
                isLoading={true}
              />
            ))
          ) : allReports.length > 0 ? (
            // 누적된 보고서 목록 렌더링
            allReports.map((item: ReportItem) => (
              <Card
                key={item.id}
                className="w-full border border-gray-200 rounded-xl"
                onClick={() =>
                  setSelectedReport({
                    reportId: item.id,
                    tags: reportTags,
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
                </CardContent>
              </Card>
            ))
          ) : (
            <Text className="text-center text-neutral-500">
              보고서가 없습니다.
            </Text>
          )}

          {/* 스크롤 감지용 마커 */}
          <div ref={loadMoreRef} className="w-full h-10">
            {isFetchingNextPage && (
              <div className="w-full py-4 flex justify-center">
                <div className="animate-pulse flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            )}
          </div>

          {/* 목록 끝 메시지 */}
          {!hasNextPage && allReports.length > 0 && (
            <Text className="text-center text-neutral-500 py-4">
              모든 보고서를 불러왔습니다.
            </Text>
          )}
        </div>
      </form>
    </div>
  );
};

export default ReportListPage;
