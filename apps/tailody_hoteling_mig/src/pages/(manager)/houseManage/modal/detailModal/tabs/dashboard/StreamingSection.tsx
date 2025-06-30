import { Button, Card, Text } from "@repo/ui";
import * as React from "react";

interface StreamingSectionProps {
  isLoading: boolean;
}

const StreamingSection = ({ isLoading }: StreamingSectionProps) => {
  return (
    <Card className="flex flex-col gap-2 h-full" isLoading={isLoading}>
      <div className="p-4 pb-2 flex-shrink-0 h-full flex flex-col gap-2">
        <div className="flex justify-between items-center mb-4">
          <Text variant="label" size="lg">
            실시간 영상
          </Text>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <Text size="sm" className="text-gray-500">
              데이터 업데이트 - 1분전
            </Text>
          </div>
        </div>

        {/*<div className="flex-1 px-4 pb-2 min-h-0 flex flex-col">*/}
        {/*  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex-1 flex items-center justify-center mb-4 min-h-[200px]">*/}
        {/*    <div className="text-center text-gray-500">*/}
        {/*      <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">*/}
        {/*        <svg*/}
        {/*          className="w-8 h-8 text-gray-400"*/}
        {/*          fill="none"*/}
        {/*          stroke="currentColor"*/}
        {/*          viewBox="0 0 24 24"*/}
        {/*        >*/}
        {/*          <path*/}
        {/*            strokeLinecap="round"*/}
        {/*            strokeLinejoin="round"*/}
        {/*            strokeWidth={2}*/}
        {/*            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 002 2v8a2 2 0 002 2z"*/}
        {/*          />*/}
        {/*        </svg>*/}
        {/*      </div>*/}
        {/*      <Text size="sm" bold className="mb-1">*/}
        {/*        네트워크 연결 오류*/}
        {/*      </Text>*/}
        {/*      <Text size="xs">동영상이 로딩되지 않습니다</Text>*/}
        {/*    </div>*/}
        {/*  </div>*/}

        <div className="flex-1 bg-gray-300 rounded-xl flex items-center justify-center">
          <div className="text-center text-gray-500 flex-1">
            <div className="w-16 h-16 bg-gray-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 002 2v8a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <Text size="sm" bold className="mb-1">
                네트워크 연결 오류
              </Text>
            </div>
            <div>
              <Text size="xs">동영상이 로딩되지 않습니다</Text>
            </div>
          </div>
        </div>
        <div className="flex justify-start flex-shrink-0">
          <Button variant="light" size="sm" className="w-1/5 min-w-fit">
            상세 보기
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default StreamingSection;
