import React, { useEffect, useMemo, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import {
  Button,
  Card,
  Select,
  Text,
  TextArea,
  toastMessage,
  Input,
} from "@repo/ui";
import useDataTableState from "@/hook/useDataTableState.ts";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getAdminUseGroupRequest,
  GetAdminUseGroupRequestContent,
  getCustomerRooms,
  getManagerRooms,
  getUserListByGroupId,
  MEMBER_ROLE_ENUM,
  putAdminUseGroupRequest,
  USAGES_REQUEST_STATUS_ENUM,
} from "@repo/api";
import { useGroups } from "@/hook/useGroups.ts";
import { useForm } from "react-hook-form";
import { REQUEST_FORM_TYPE } from "@/pages/(manager)/requestManage/modal/RequestConfirmModal.tsx";
import { Send } from "lucide-react";
import { formatDate } from "@storybook/blocks";
import displayDateTime from "@/utils/displayDateTime.ts";
import ManagerChatDetail from "@/pages/(manager)/chatManage/ChatRoom.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export interface REQUEST_SEARCH_FORM_TYPE {
  startDate?: string | null;
  endDate?: string | null;
  requesterId?: number | null;
  status?: USAGES_REQUEST_STATUS_ENUM | null;
  petId?: string | null;
}

const ManagerChatManagePage = () => {
  const { selectedGroup } = useGroups();
  const [page, setPage] = useState(0);
  const [size] = useState(10); // 페이지 크기 설정

  const [selectRoomId, setSelectRoomId] = useState<number | null>(null);

  const {
    data: managerChatRooms,
    refetch: managerChatRoomRefetch,
    isLoading: isManagerChatLoading,
  } = useQuery({
    queryKey: ["getManagerRooms"],
    queryFn: () =>
      getManagerRooms({
        queryParams: {
          groupId: selectedGroup?.id,
          page: page,
          size: 10,
        },
      }),
  });

  const [isFormVisible, setIsFormVisible] = useState(false);

  // 폼 상태
  const [formData, setFormData] = useState({
    userId: "",
    message: "",
  });

  // 폼 초기화
  const resetForm = () => {
    setFormData({
      userId: "",
      message: "",
    });
  };

  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState<REQUEST_SEARCH_FORM_TYPE>({
    status: USAGES_REQUEST_STATUS_ENUM.PENDING,
  });

  // react-hook-form 설정
  const { handleSubmit, register, reset } = useForm<REQUEST_SEARCH_FORM_TYPE>({
    mode: "onSubmit",
    defaultValues: {
      status: USAGES_REQUEST_STATUS_ENUM.PENDING,
    },
  });

  const isChatVisible = useMemo(() => {
    return !!selectedGroup?.id && !!selectRoomId;
  }, [selectedGroup, selectRoomId]);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "나는 무너 곰을 꾸는 무너!!! 무너는 바다로 가야 해",
      time: "9:41",
      isUser: false,
    },
    {
      id: 2,
      text: "나는 무너 곰을 꾸는 무너!!! 무너는 바다로 가야 해",
      time: "9:41",
      isUser: true,
    },
    {
      id: 3,
      text: "나는 무너 곰을 꾸는 무너!!! 무너는 바다로 가야 해",
      time: "9:41",
      isUser: false,
    },
    {
      id: 4,
      text: "나는 무너 곰을 꾸는 무너!!! 무너는 바다로 가야 해",
      time: "9:41",
      isUser: true,
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        time: new Date().toLocaleTimeString("ko-KR", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
        isUser: true,
      };
      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  const {
    data: userList,
    refetch: userListRefetch,
    isLoading: isUserListLoading,
  } = useQuery({
    queryKey: ["getUserListByGroupId", selectedGroup],
    queryFn: () =>
      getUserListByGroupId({
        pathParams: {
          groupId: selectedGroup?.id || 0,
        },
        queryParams: {
          role: MEMBER_ROLE_ENUM.CUSTOMER,
        },
      }),
    enabled: !!selectedGroup?.id,
  });

  const userSelectOption = useMemo(() => {
    return (
      userList?.data?.map((item) => ({
        label: item.userName,
        value: item.userId,
      })) || []
    );
  }, [userList]);

  const {
    data: useGroupRequestList,
    refetch: useGroupRequestRefetch,
    isLoading: isUseGroupRequestLoading,
  } = useQuery({
    queryKey: [
      "getUserListByGroupId",
      selectedGroup?.id,
      searchQuery,
      page,
      size,
    ],
    queryFn: () =>
      getAdminUseGroupRequest({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        queryParams: {
          page,
          size,
          ...searchQuery,
        },
      }),
    enabled: selectedGroup?.id !== undefined,
  });

  // 안전한 데이터 처리
  const safeUserData = useGroupRequestList?.data?.content || [];

  const { paginatedData, handleResetSelected, getRowId, isDatTableLoading } =
    useDataTableState<GetAdminUseGroupRequestContent & { id: string | number }>(
      {
        isLoading: isUseGroupRequestLoading,
        tableData: safeUserData.map((row) => ({
          ...row,
        })),
        usePagination: false, // 서버 사이드 페이지네이션 사용 시 false
      },
    );

  // 폼 저장
  const handleSave = async () => {
    if (!formData.userId || !formData.message) {
      toastMessage({
        message: "모든 필드를 입력해주세요",
        type: "error",
      });
      return;
    }
    // 추가
    try {
      // await regCondition({
      //   pathParams: {
      //     nodeId: nodeId.toString(),
      //   },
      //   bodyParams: {
      //     name: formData.name,
      //     metricType: formData.type,
      //     metadata: {
      //       thresholdType: formData.condition,
      //       thresholdValue: formData.threshold,
      //       unit: unit,
      //       severity: "HIGH", // 기본값 설정
      //     },
      //   },
      // });
    } catch (error) {
      console.error("Create failed:", error);
    }
  };

  // 취소
  const handleCancel = () => {
    setIsFormVisible(false);
    resetForm();
  };

  const {
    mutateAsync: putAdminUseGroupRequestMutate,
    isPending: isPutAdminUseGroupRequestPending,
  } = useMutation({
    mutationFn: (reqData: REQUEST_FORM_TYPE) =>
      putAdminUseGroupRequest({
        pathParams: {
          requestId: reqData?.id || -1,
        },
        bodyParams: {
          approved: reqData?.approved || false,
          rejectReason: reqData?.rejectReason,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        useGroupRequestRefetch();
        toastMessage({
          message: "요청 처리 성공",
          type: "success",
        });
      } else {
        toastMessage({
          message: "요청 처리 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "요청 처리 중 오류가 발생했습니다",
        type: "error",
      });
    },
  });

  // 페이지 변경 시 선택 상태 초기화
  useEffect(() => {
    handleResetSelected();
  }, [page, handleResetSelected]);

  // 추가 버튼 클릭
  const handleAddClick = () => {
    resetForm();
    setIsFormVisible(true);
  };

  // 채팅목록  클릭
  const handleChatClick = (chatRoomId: number) => {
    if (isFormVisible) {
      setIsFormVisible(false);
    }
    setSelectRoomId(chatRoomId);
  };

  // 검색 제출 핸들러
  const onSearchSubmit = (data: REQUEST_SEARCH_FORM_TYPE) => {
    setSearchQuery(data);
    setPage(0); // 검색 시 첫 페이지로 이동
  };

  // 검색 초기화 핸들러
  const handleReset = () => {
    reset({
      startDate: null,
      endDate: null,
      requesterId: null,
      status: null,
      petId: null,
    });
    setSearchQuery({
      startDate: null,
      endDate: null,
      requesterId: null,
      status: null,
      petId: null,
    });
    setPage(0); // 초기화 시 첫 페이지로 이동
  };

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout
        title="문의 목록"
        description={`총 ${useGroupRequestList?.data?.totalElements || 0}개`}
      >
        <div className={"flex gap-2"}>
          <Button
            variant={"ghost"}
            className={"px-4 py-2 rounded-md bg-white"}
            size={"sm"}
            onClick={() => setIsSearchQueryOpen((prev) => !prev)}
          >
            검색필터
          </Button>
        </div>
      </FunctionLayout>

      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            phone: {
              label: "사용자 연락처",
              type: "input",
              config: {
                ...register("requesterId"),
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}
      <div className="flex h-full gap-6 p-6 text-left">
        {/* 좌측 목록 영역 */}
        <div className={isFormVisible || isChatVisible ? "flex-1" : "w-full"}>
          <Card className="p-6 h-full">
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 text-left">
                <Text variant="label" size="lg">
                  채팅 목록
                </Text>
              </div>
              <div>
                <Button
                  onClick={handleAddClick}
                  variant="ghost"
                  size="sm"
                  className="text-blue-500"
                >
                  추가
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {managerChatRooms ? (
                managerChatRooms.data?.content.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors"
                      onClick={() => handleChatClick(item.id)}
                    >
                      <div className="flex-1 flex flex-col justify-start items-start gap-2">
                        <div>
                          <Text variant="label">{item.customerId}</Text>
                        </div>
                        <div>
                          <Text variant="secondary" className="font-medium">
                            {`담당자 : ${item.managerId ? item.managerId : "미정"}`}
                          </Text>
                        </div>
                      </div>

                      <div className="flex-1">
                        <Text variant="secondary">메세지</Text>
                      </div>

                      <div className="flex-1">
                        <Text variant="secondary">
                          {displayDateTime(item.createdAt)}
                        </Text>
                      </div>

                      {!!item.unreadCount && (
                        <div className="flex items-center gap-4">
                          <Button
                            onClick={handleSend}
                            className="bg-danger-500 hover:bg-danger-100 text-white rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 transition-colors"
                          >
                            {item.unreadCount}
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col justify-center items-center h-full w-full">
                  <div>
                    <Text variant={"secondary"}>등록된 채팅이 없습니다.</Text>
                  </div>
                  <div>
                    <Text variant={"secondary"} size="sm" className="mt-2">
                      추가 버튼을 눌러 새로운 채팅을 설정해보세요.
                    </Text>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {!!selectedGroup?.id && selectRoomId && (
          <ManagerChatDetail
            groupId={selectedGroup?.id}
            chatRoomId={selectRoomId}
          />
          // <div
          //   className={`flex-1 flex flex-col bg-white rounded-lg shadow-lg overflow-hidden`}
          // >
          //   {/* Header */}
          //   <div className="px-4 py-3 border-b border-gray-200">
          //     <Text size="lg" bold className="text-gray-800">
          //       채팅
          //     </Text>
          //   </div>
          //
          //   {/* Messages Container */}
          //   <div className="overflow-y-auto p-4 space-y-4 bg-blue-50 flex-1">
          //     {messages.map((msg, index) => (
          //       <div key={msg.id}>
          //         <div
          //           className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
          //         >
          //           <div className="flex items-end gap-2 max-w-xs">
          //             {/* 사용자가 아닐 때 시간을 왼쪽에 표시 */}
          //             {msg.isUser && (
          //               <div className="mt-4">
          //                 <Text size="xs" className="text-gray-500">
          //                   {msg.time}
          //                 </Text>
          //               </div>
          //             )}
          //
          //             <div
          //               className={`px-3 py-2 rounded-2xl text-left ${
          //                 msg.isUser
          //                   ? "bg-blue-500 text-white rounded-t-lg rounded-bl-lg"
          //                   : "bg-white text-gray-800 rounded-t-lg rounded-br-lg"
          //               }`}
          //             >
          //               <Text
          //                 size="sm"
          //                 className={
          //                   msg.isUser ? "text-white" : "text-gray-800"
          //                 }
          //               >
          //                 {msg.text}
          //               </Text>
          //             </div>
          //
          //             {/* 사용자일 때 시간을 오른쪽에 표시 */}
          //             {!msg.isUser && (
          //               <div className="mt-4">
          //                 <Text size="xs" className="text-gray-500">
          //                   {msg.time}
          //                 </Text>
          //               </div>
          //             )}
          //           </div>
          //         </div>
          //
          //         {/* Date separator */}
          //         {index === 1 && (
          //           <div className="flex justify-center my-4">
          //             <div className="bg-gray-100 px-3 py-1 rounded-full">
          //               <Text size="xs" className="text-gray-500">
          //                 2025.07.28
          //               </Text>
          //             </div>
          //           </div>
          //         )}
          //       </div>
          //     ))}
          //   </div>
          //
          //   {/* Input Area */}
          //   <div className="p-4 border-t border-gray-200 ">
          //     <div className="flex items-center justify-center gap-2">
          //       <div className="flex-1">
          //         <TextArea
          //           placeholder="메세지를 입력하세요..."
          //           value={message}
          //           onChange={(e) => setMessage(e.target.value)}
          //           className="border-gray-300 focus:border-blue-500 rounded-full"
          //         />
          //       </div>
          //       <Button
          //         onClick={handleSend}
          //         className="bg-blue-500 hover:bg-blue-600 text-white rounded-full h-10 w-10 flex items-center justify-center flex-shrink-0 transition-colors"
          //       >
          //         <Send size={20} className="text-white" />
          //       </Button>
          //     </div>
          //   </div>
          // </div>
        )}

        {/* 우측 폼 영역 */}
        {isFormVisible && (
          <div className="flex-1">
            <Card className="p-6 h-full">
              <div className="flex justify-between items-center mb-6">
                <Text variant="label" size="lg">
                  채팅 추가
                </Text>
              </div>

              <div className="space-y-4">
                <div>
                  <Text size="sm" className="text-gray-600 mb-2">
                    사용자
                  </Text>
                  <Select
                    options={userSelectOption}
                    value={formData.userId}
                    onValueChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        userId: value,
                      }))
                    }
                    placeholder="사용자를 선택해주세요."
                  />
                </div>

                <div>
                  <Text size="sm" className="text-gray-600 mb-2">
                    채팅내용
                  </Text>
                  <TextArea
                    rows={10}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    className="w-full h-full px-3"
                    placeholder="채팅내용을 입력해주세요."
                  />
                </div>

                <div className="flex gap-3 w-1/4">
                  <Button
                    onClick={handleSave}
                    variant={"light"}
                    className="flex-1"
                    disabled={!formData.userId || !formData.message}
                  >
                    생성하기
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="secondary"
                    className="flex-1"
                  >
                    취소하기
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerChatManagePage;
