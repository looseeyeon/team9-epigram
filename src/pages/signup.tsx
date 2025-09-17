import Link from "next/link";
import Image from "next/image";

export default function Signup() {
  return (
    <div className="w-[1920px] h-[1280px] bottom-0 top-0absolute bg-slate-100 overflow-hidden">
      <div className="w-[640px] left-[640px] top-[293px] absolute inline-flex flex-col justify-start items-start gap-14">
        <Image src="/logo.png" alt="logo" width={172} height={48} />
        <div className="self-stretch flex flex-col justify-start items-start gap-14">
          <div className="size- flex flex-col justify-start items-start gap-2.5">
            <div className="size- flex flex-col justify-start items-start gap-6">
              <div className="size- flex flex-col justify-start items-start gap-4">
                <div className="w-[640px] flex flex-col justify-start items-start gap-2">
                  <label className="text-slate-700 text-lg font-medium font-['Pretendard'] leading-relaxed text-left">
                    이메일
                  </label>
                  <div className="w-[640px] h-16 px-4 bg-slate-100 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 inline-flex justify-start items-center gap-2">
                    <input
                      type="email"
                      placeholder="이메일"
                      className="flex-1 bg-transparent text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose outline-none"
                    />
                  </div>
                </div>
                <div className="w-[640px] flex flex-col justify-start items-start gap-2">
                  <label className="text-slate-700 text-lg font-medium font-['Pretendard'] leading-relaxed text-left">
                    비밀번호
                  </label>
                  <div className="w-[640px] h-16 px-4 bg-slate-100 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 inline-flex justify-start items-center gap-2">
                    <input
                      type="password"
                      placeholder="비밀번호"
                      className="flex-1 bg-transparent text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose outline-none"
                    />
                    <div
                      data-property-1="visibility_off"
                      className="size-6 overflow-hidden"
                    >
                      <Image
                        src="/visibility.png"
                        alt="visibility_off"
                        width={20}
                        height={20}
                      />
                    </div>
                  </div>
                </div>
                <div className="w-[640px] flex flex-col justify-start items-start gap-2">
                  <div className="w-[640px] h-16 px-4 bg-slate-100 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 inline-flex justify-start items-center gap-2">
                    <input
                      type="password"
                      placeholder="비밀번호 확인"
                      className="flex-1 bg-transparent text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose outline-none"
                    />
                    <div
                      data-property-1="visibility_off"
                      className="size-6 overflow-hidden"
                    >
                      <Image
                        src="/visibility.png"
                        alt="visibility_off"
                        width={20}
                        height={20}
                      />
                    </div>
                  </div>
                </div>
                <div className="w-[640px] flex flex-col justify-start items-start gap-2">
                  <label className="text-slate-700 text-lg font-medium font-['Pretendard'] leading-relaxed text-left">
                    닉네임
                  </label>
                  <div className="w-[640px] h-16 px-4 bg-slate-100 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 inline-flex justify-start items-center gap-2">
                    <input
                      type="text"
                      placeholder="닉네임"
                      className="flex-1 bg-transparent text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose outline-none"
                    />
                  </div>
                </div>
              </div>
              <button className="w-[640px] h-16 px-4 bg-slate-300 rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-100 inline-flex justify-center items-center gap-2 hover:bg-slate-400 transition-colors">
                <div className="justify-start text-white text-xl font-semibold font-['Pretendard'] leading-loose">
                  가입하기
                </div>
              </button>
            </div>
            <div className="size- pr-2 inline-flex justify-center items-center gap-2">
              <div className="justify-start text-slate-400 text-xl font-medium font-['Pretendard'] leading-loose">
                이미 회원이신가요?
              </div>
              <Link
                href="/login"
                className="justify-start text-zinc-700 text-xl font-medium font-['Pretendard'] underline leading-relaxed hover:text-zinc-800 transition-colors"
              >
                로그인
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[1920px] h-20  py-6 left-0 top-0 absolute bg-white border-b border-zinc-300 inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden">
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={131} height={36} />
        </Link>
      </div>
    </div>
  );
}
