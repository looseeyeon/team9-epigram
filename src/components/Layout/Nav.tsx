import Image from "next/image";
import Link from "next/link";

export default function Nav() {
  return (
    <div className="w-[1920px] h-20 px-28 py-6 bg-white border-b border-zinc-100 inline-flex justify-between items-center overflow-hidden">
      <Image src="/logo.png" alt="logo" width={91} height={26} />
      <div className="text-center justify-start text-neutral-700 font-semibold font-['Pretendard']">
        피드
      </div>

      <div className="flex justify-start items-center gap-1.5">
        <div className="size-12 relative overflow-hidden text-center border-line-100 border-zinc-100 ">
          <Link
            href="/login"
            className="text-center justify-start text-neutral-700 text-base font-semibold font-['Pretendard'] leading-relaxed"
          >
            로그인
          </Link>
        </div>
      </div>
    </div>
  );
}
