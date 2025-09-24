// PetSocialityForm.tsx
import React, { useState } from "react";
import { Button, Text, Progress, Badge, TextArea } from "@repo/ui";
import { SocialityData } from "@/pages/(customer)/user/pet-manage-mig/components/PetForm.tsx";
import { SCHEDULE_STATUS_ENUM } from "@/pages/(manager)/(user)/scheduleManage/types.ts";

type OnBackFallBack = () => void;

interface PetSocialityFormProps {
  onSubmit: (data: SocialityData) => void;
  onBack: (fallback: OnBackFallBack, step: number) => void;
  initialData: SocialityData;
}

interface Question {
  id: string;
  title: string;
  description?: string;
  options: Array<{
    label: string;
    value: string;
    color?: string;
  }>;
  multiSelect?: boolean;
}

const questions: Question[] = [
  {
    id: "stress",
    title: "스트레스를 받아본 적 표현을 적어주세요",
    description:
      "병원이나 간식을 줄때와 같은 주세요\n예) 응가를 했고, 다리를 질질끔 수율",
    options: [
      {
        label: "간식탐닉",
        value: "treat_seeking",
      },
      { label: "선생님애", value: "teacher_friendly" },
      { label: "배고파요", value: "hungry" },
    ],
    multiSelect: true,
  },
  {
    id: "sounds",
    title: "콤 소리(짓는혹족·콘소리·모든) 소음에 대한 민감도는 어떻게 되나요?",
    description:
      "병원이나 간식을 줄때와 같은 주세요\n예) 응가를 했고, 다리를 질질끔 수율",
    options: [
      { label: "민감함", value: "sensitive" },
      { label: "보통", value: "normal" },
      { label: "둔감함", value: "insensitive" },
    ],
  },
  {
    id: "behaviors",
    title: "다른 동물 or 사람들과 보정을에에 어떻게 어떻나요?",
    description:
      "병원이나 간식을 줄때와 같은 주세요\n예) 응가를 했고, 다리를 질질끔 수율",
    options: [
      { label: "꼬리 들어(갑가움)", value: "tail_up_happy" },
      { label: "꼬리내리기", value: "tail_down_scared" },
      { label: "꼬리 눈들리기", value: "tail_wagging" },
    ],
  },
];

const stepByQuestions = [
  {
    id: 0,
    title: "행동분석",
    questions: questions,
  },
  {
    id: 1,
    title: "소음민감도",
    questions: questions,
  },
  {
    id: 2,
    title: "응급대응",
    questions: questions,
  },
];

const PetSocialityForm = ({
  onSubmit,
  onBack,
  initialData,
}: PetSocialityFormProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<SocialityData>(initialData);
  const [inputMessage, setInputMessage] = useState("");

  const [selectOptions, setSelectOptions] = useState<string[]>([]);

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleOptionSelect = (questionId: string, value: string) => {
    setFormData((prev) => {
      const currentValues = prev[questionId as keyof SocialityData] || [];

      if (currentQuestion.multiSelect) {
        // 다중 선택인 경우
        const newValues = currentValues.includes(value)
          ? currentValues.filter((v) => v !== value)
          : [...currentValues, value];
        return {
          ...prev,
          [questionId]: newValues,
        };
      } else {
        // 단일 선택인 경우
        return {
          ...prev,
          [questionId]: [value],
        };
      }
    });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onSubmit(formData);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const isOptionSelected = (value: string) => {
    const currentValues =
      formData[currentQuestion.id as keyof SocialityData] || [];
    return currentValues.includes(value);
  };

  const hasSelectedOptions = () => {
    const currentValues =
      formData[currentQuestion.id as keyof SocialityData] || [];
    return currentValues.length > 0;
  };

  return (
    <div className="flex flex-col h-full mb-20">
      {/* Progress Bar */}
      <div className="py-2">
        <div className="flex justify-between items-center mb-2">
          <Text size="sm" className="text-gray-500">
            {currentStep + 1}/{questions.length} 단계
          </Text>
          <Text size="sm" className="text-gray-500">
            {stepByQuestions[currentStep].title}
          </Text>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      {/* Question Content */}
      <div className="flex-1 py-6 text-left">
        {stepByQuestions[currentStep].questions.map((question, index) => {
          return (
            <div>
              <div className="mb-4">
                <Text variant="label" className="text-xl font-bold mb-4">
                  Q{index + 1}
                </Text>
                <Text size="lg" className="font-semibold mb-3">
                  {question.title}
                </Text>
              </div>
              <div className="space-y-3">
                {/* 개별 상태 필터 */}
                <div className="flex items-center justify-start gap-2">
                  {question.options.map((item) => (
                    <Badge
                      key={item.value}
                      className={`cursor-pointer text-xs font-semibold px-4 py-2 transition-colors ${
                        isOptionSelected(item.value)
                          ? "bg-primary text-white"
                          : "bg-neutral-100 text-neutral-300 hover:bg-neutral-200"
                      }`}
                      onClick={() =>
                        handleOptionSelect(currentQuestion.id, item.value)
                      }
                      role="button"
                      aria-label={`${item.label} 상태 ${selectOptions.includes(item.value) ? "해제" : "선택"}`}
                      aria-pressed={selectOptions.includes(item.value)}
                    >
                      {item.label}
                    </Badge>
                  ))}
                </div>
                {question.description && (
                  <div className="py-2 rounded-lg">
                    <Text size="sm" className="text-gray-600 leading-relaxed">
                      추가 설명
                    </Text>
                    <TextArea
                      placeholder={currentQuestion.description}
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      className="h-20 bg-gray-100 border-none focus:border-blue-500 rounded-xl resize-none"
                      rows={3}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto">
        <Button
          size="lg"
          className="w-full"
          onClick={handleNext}
          disabled={!hasSelectedOptions()}
          aria-label={
            currentStep === questions.length ? "완료하기" : "다음 단계로"
          }
        >
          {currentStep === questions.length - 1 ? "완료" : "다음"}
        </Button>
      </div>
    </div>
  );
};

export default PetSocialityForm;
