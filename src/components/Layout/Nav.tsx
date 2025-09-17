import Image from "next/image";
import Link from "next/link";

export default function Nav() {
  return (
    <div
      data-property-1="default"
      data-property-2="lg"
      className="w-[1920px] h-20 px-28 py-6 left-0 top-0 absolute bg-white border-b border-zinc-100 inline-flex justify-between items-center overflow-hidden"
    >
      <div className="w-[1920x] flex justify-start items-space gap-6">
        <div className="size- flex justify-start items-center gap-9">
          <Link href="/">
            <Image src="/logo.png" alt="logo" width={91} height={26} />
          </Link>
          <div className="w-20 flex justify-space-between items-center gap-6">
            <div className="text-center justify-start text-neutral-700 text-base font-semibold font-['Pretendard'] leading-relaxed">
              피드
            </div>
          </div>
        </div>
      </div>
      <div className="size- flex justify-start items-center gap-1.5">
        <Link
          href="/login"
          className="text-center justify-start text-neutral-700 text-base font-semibold font-['Pretendard'] leading-relaxed hover:text-neutral-900 transition-colors"
        >
          로그인
        </Link>
      </div>
    </div>
  );
}
