import { Button } from "@repo/ui";
import Link from "next/link";

interface FoundEmailResultProps {
  findEmails: string[];
}

const FoundEmailResult = ({ findEmails }: FoundEmailResultProps) => {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      {findEmails.map((item, index) => {
        return (
          <div
            key={`${item}-${index}`}
            className="flex flex-col items-start justify-start gap-3"
          >
            <div className="self-stretch text-lg font-bold">회원정보</div>
            <div className="flex flex-col items-start justify-start gap-2 self-stretch rounded-xl border border-[#e7e7e7] bg-white px-4 py-6">
              <div className="self-stretch text-base font-semibold">{item}</div>
            </div>
          </div>
        );
      })}

      <div className="fixed left-0 right-0 bottom-0 mb-4 flex w-full gap-3 px-2">
        <Link href="/find-password" className="flex-1">
          <Button variant="secondary" size={"lg"} className="w-full">
            비밀번호 재설정
          </Button>
        </Link>
        <Link href="/signin" className="flex-1">
          <Button size={"lg"} className="w-full">
            로그인
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FoundEmailResult;
