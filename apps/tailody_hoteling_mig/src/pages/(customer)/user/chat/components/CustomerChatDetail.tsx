import { Send } from "lucide-react";
import React, { useState } from "react";
import {
  Button,
  Card,
  Select,
  Text,
  TextArea,
  toastMessage,
  Input,
} from "@repo/ui";
import { useLocation } from "react-router";
import useHeader from "@/hook/useHeader.ts";

const CustomerChatDetail = () => {
  useHeader({ showBack: true, title: "강남 압구정점" });

  const location = useLocation();

  // URL에서 nodeId와 houseId 파라미터 추출
  const urlParams = new URLSearchParams(location.search);
  const chatIdFromUrl = urlParams.get("id");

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
      text: "나는 무너 곰을 꾸는 무너!!!\n무너는 바다로 가야 해\n안녕하세요",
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

  return (
    <div
      className={`flex-1 flex flex-col h-full bg-white rounded-lg overflow-hidden`}
    >
      {/* Messages Container */}
      <div className="overflow-y-auto space-y-4 flex-1 p-4">
        {messages.map((msg, index) => (
          <div key={msg.id}>
            <div
              className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
            >
              <div className="flex items-end gap-2 max-w-[50%]">
                {/* 지점 메시지일 때 시간을 왼쪽에 표시 */}
                {!msg.isUser && (
                  <div className="mb-1">
                    <Text size="xs" className="text-gray-500">
                      {msg.time}
                    </Text>
                  </div>
                )}

                <div
                  className={`px-3 py-2 rounded-2xl ${
                    msg.isUser
                      ? "bg-blue-500 text-white rounded-t-lg rounded-bl-lg text-left"
                      : "bg-gray-100 text-gray-800 rounded-t-lg rounded-br-lg text-left"
                  }`}
                >
                  <Text
                    size="sm"
                    className={msg.isUser ? "text-white" : "text-gray-800"}
                  >
                    {msg.text.split("\n").map((line, lineIndex) => (
                      <React.Fragment key={lineIndex}>
                        {line}
                        {lineIndex < msg.text.split("\n").length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </Text>
                </div>

                {/* 사용자 메시지일 때 시간을 오른쪽에 표시 */}
                {msg.isUser && (
                  <div className="mb-1">
                    <Text size="xs" className="text-gray-500">
                      {msg.time}
                    </Text>
                  </div>
                )}
              </div>
            </div>

            {/* Date separator */}
            {index === 1 && (
              <div className="flex justify-center my-4">
                <div className="bg-gray-100 px-3 py-1 rounded-full">
                  <Text size="xs" className="text-gray-500">
                    2025.07.28
                  </Text>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <TextArea
              placeholder="메세지를 입력하세요..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-gray-100 focus:border-blue-500 rounded-xl resize-none"
              rows={3}
            />
          </div>
          <button
            onClick={handleSend}
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-full h-12 w-12 flex items-center justify-center flex-shrink-0 transition-colors"
          >
            <Send size={20} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerChatDetail;
