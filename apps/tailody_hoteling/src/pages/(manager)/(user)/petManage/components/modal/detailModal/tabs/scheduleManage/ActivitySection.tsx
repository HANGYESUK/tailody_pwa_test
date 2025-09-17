// ActivitySection.tsx
import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Checkbox,
  Cookie,
  DogTraining,
  Rest,
  Text,
  TextArea,
  WalkDog,
} from "@repo/ui";

type ActivityType = "walk" | "rest" | "training" | "snack" | "bath";

interface Activity {
  id: string;
  type: ActivityType;
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
}

interface ActiveActivity {
  id: string;
  activityType: ActivityType;
  activityName: string;
  startTime: Date;
  petName: string;
}

// Mock 데이터
const activities: Activity[] = [
  {
    id: "walk",
    type: "walk",
    name: "산책",
    icon: WalkDog,
    color: "bg-green-500",
  },
  {
    id: "rest",
    type: "rest",
    name: "휴게",
    icon: Rest,
    color: "bg-blue-500",
  },
  {
    id: "training",
    type: "training",
    name: "간식 급여",
    icon: Cookie,
    color: "bg-yellow-500",
  },
  {
    id: "snack",
    type: "snack",
    name: "훈련",
    icon: DogTraining,
    color: "bg-gray-600",
  },
  {
    id: "bath",
    type: "bath",
    name: "목욕(훈욕실)",
    icon: Rest,
    color: "bg-purple-500",
  },
];

const PetActivityManager = () => {
  const [selectedActivity, setSelectedActivity] = useState<string>("");
  const [isImmediateEnd, setIsImmediateEnd] = useState<boolean>(false);
  const [endReason, setEndReason] = useState<string>("");
  const [activeActivities, setActiveActivities] = useState<ActiveActivity[]>(
    [],
  );
  const [selectedActiveActivity, setSelectedActiveActivity] =
    useState<string>("");
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // 현재 시간 업데이트
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 경과 시간 계산 함수
  const getElapsedTime = (startTime: Date): string => {
    const now = currentTime;
    const diff = now.getTime() - startTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  // 활동 선택 핸들러
  const handleActivitySelect = (activityId: string) => {
    setSelectedActivity(activityId);
  };

  // 즉시 종료 체크박스 핸들러
  const handleImmediateEndChange = (checked: boolean) => {
    setIsImmediateEnd(checked);
    if (!checked) {
      setEndReason("");
    }
  };

  // 활동 등록 핸들러
  const handleRegisterActivity = () => {
    if (!selectedActivity) {
      alert("활동을 선택해주세요.");
      return;
    }

    if (isImmediateEnd) {
      // 즉시 종료 체크 시 아무 동작 하지 않음
      return;
    }

    const activity = activities.find((a) => a.id === selectedActivity);
    if (!activity) return;

    const newActiveActivity: ActiveActivity = {
      id: `${selectedActivity}-${Date.now()}`,
      activityType: activity.type,
      activityName: activity.name,
      startTime: new Date(),
      petName: "뽀삐", // Mock 펫 이름
    };

    setActiveActivities((prev) => [...prev, newActiveActivity]);
    setSelectedActivity("");
  };

  // 진행 중인 활동 선택 핸들러
  const handleActiveActivitySelect = (activityId: string) => {
    setSelectedActiveActivity(
      selectedActiveActivity === activityId ? "" : activityId,
    );
  };

  // 활동 종료 핸들러
  const handleEndActivity = () => {
    if (!selectedActiveActivity) return;

    setActiveActivities((prev) =>
      prev.filter((activity) => activity.id !== selectedActiveActivity),
    );
    setSelectedActiveActivity("");
    setEndReason("");
  };

  const isRegDisabled = useMemo(() => {
    return !selectedActivity || (isImmediateEnd && !endReason);
  }, [isImmediateEnd, selectedActivity, endReason]);

  return (
    <div className="grid grid-cols-1 gap-2 mt-6">
      <div className="pb-2">
        <Text size={"2xl"} bold>
          활동수행
        </Text>
        <p className="text-sm text-gray-600 mt-1">
          즉시종료를 체크하면 활동등록시 즉시 종료 됩니다.
        </p>
      </div>
      <div
        className={`grid ${activeActivities.length > 0 ? "grid-cols-2" : "grid-cols-1"} gap-6`}
      >
        {/* 왼쪽: 활동수행 */}
        <div className="bg-white">
          <div
            className={
              "flex flex-col items-start gap-2 p-4 border border-gray-200 rounded-lg"
            }
          >
            {/* 활동목록 */}
            <div>
              <div className="mb-4">
                <Text bold className="text-neutral-400">
                  활동목록
                </Text>
              </div>
              <div className="flex flex-wrap gap-3">
                {activities.map((activity) => {
                  const IconComponent = activity.icon;
                  const isSelected = selectedActivity === activity.id;

                  return (
                    <div
                      key={activity.id}
                      onClick={() => handleActivitySelect(activity.id)}
                      className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all cursor-pointer ${
                        isSelected
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-white hover:bg-gray-50"
                      }`}
                      aria-label={`${activity.name} 활동 선택`}
                    >
                      <IconComponent
                        className="w-8 h-8 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <Text size={"sm"} bold className="whitespace-nowrap">
                        {activity.name}
                      </Text>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 즉시종료 */}
            <div className="w-full space-y-3">
              <div className="flex items-center space-x-2 my-2">
                <Checkbox
                  id="immediateEnd"
                  checked={isImmediateEnd}
                  onCheckedChange={handleImmediateEndChange}
                  label={"즉시종료"}
                />
              </div>

              {isImmediateEnd && (
                <div className="space-y-2">
                  <TextArea
                    rows={5}
                    value={endReason}
                    onChange={(e) => setEndReason(e.target.value)}
                    placeholder="활동 수행 내역을 직접입력 하세요.&#10;해당 내용은 활동 내역의 메모로 표기 됩니다."
                    className="w-full h-full"
                    aria-label="즉시종료 사유 입력"
                  />
                </div>
              )}
            </div>

            {/* 활동등록 버튼 */}
            <Button
              onClick={handleRegisterActivity}
              className="w-1/6 bg-blue-500 hover:bg-blue-600 text-white"
              disabled={isRegDisabled}
            >
              활동등록
            </Button>
          </div>
        </div>

        {/* 오른쪽: 활동중 */}
        {activeActivities.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="p-6 pb-2">
              <h2 className="text-xl font-bold">활동중</h2>
            </div>
            <div className="p-4 space-y-4">
              {activeActivities.map((activity) => {
                const activityInfo = activities.find(
                  (a) => a.type === activity.activityType,
                );
                const IconComponent = activityInfo?.icon || WalkDog;
                const isSelected = selectedActiveActivity === activity.id;

                return (
                  <div
                    key={activity.id}
                    className={`py-4 px-2 space-y-3 flex flex-col items-start border ${isSelected ? "border-primary" : "hover:bg-gray-50 "} rounded-lg transition-colors`}
                  >
                    <div className={"w-full"}>
                      <button
                        onClick={() => handleActiveActivitySelect(activity.id)}
                        className="w-full flex items-center justify-between"
                        aria-label={`${activity.activityName} 활동 상세보기`}
                      >
                        <div className="flex items-center gap-3">
                          <IconComponent
                            className="w-10 h-10 text-green-500"
                            aria-hidden="true"
                          />
                          <span className="font-medium">
                            {activity.activityName}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-blue-600">
                            진행중 · {getElapsedTime(activity.startTime)}
                          </div>
                        </div>
                      </button>
                    </div>
                    {isSelected && (
                      <div className="rounded-lg space-y-4 w-full">
                        <TextArea
                          value={endReason}
                          onChange={(e) => setEndReason(e.target.value)}
                          placeholder="활동 수행 내역을 직접입력 하세요.&#10;해당 내용은 활동 내역의 메모로 표기 됩니다."
                          rows={5}
                          className="w-full h-20"
                          aria-label="활동 종료 사유 입력"
                        />

                        <Button
                          onClick={handleEndActivity}
                          variant="light"
                          className="w-1/6"
                        >
                          활동종료
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetActivityManager;
