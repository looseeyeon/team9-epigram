import Nav from "@/components/Layout/Nav";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/Layout/Layout";

export default function AddEpigram() {
  return (
    <div className="w-[1920px] h-[1424px] top-0 bottom-0 relative bg-white overflow-hidden">
  <Nav /> 
      <div className="w-[640px] left-[640px] top-[136px] absolute inline-flex flex-col justify-start items-start gap-10">
        <div className="self-stretch text-left text-black text-2xl font-semibold font-['Pretendard'] leading-loose">
          에피그램 만들기
        </div>
        <div className="self-stretch flex flex-col justify-start items-start gap-10">
          <div className="self-stretch flex flex-col justify-start items-start gap-14">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="size- inline-flex justify-start items-start gap-1.5">
                <div className="text-left text-neutral-700 text-xl font-semibold font-['Pretendard'] leading-loose">
                  내용
                </div>
                <div className="size- pt-[3px] inline-flex flex-col justify-start items-start gap-2.5">
                  <div className="text-left text-red-400 text-2xl font-medium font-['Pretendard'] leading-loose">
                    *
                  </div>
                </div>
              </div>
              <textarea
                placeholder="500자 이내로 입력해주세요."
                maxLength={500}
                className="w-[640px] h-36 px-4 py-2.5 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose resize-none"
              />
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="size- inline-flex justify-start items-start gap-1.5">
                <div className="text-left text-neutral-700 text-xl font-semibold font-['Pretendard'] leading-loose">
                  저자
                </div>
                <div className="size- pt-[3px] inline-flex flex-col justify-start items-start gap-2.5">
                  <div className="text-left text-red-400 text-2xl font-medium font-['Pretendard'] leading-loose">
                    *
                  </div>
                </div>
              </div>
              <div className="size- flex flex-col justify-start items-start gap-4">
                <div className="size- inline-flex justify-start items-start gap-6">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="authorType"
                      value="direct"
                      className="size-6 rounded-full outline outline-2 outline-offset-[-1px] outline-slate-300"
                    />
                    <span className="text-left text-neutral-700 text-xl font-medium font-['Pretendard'] leading-loose">
                      직접 입력
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="authorType"
                      value="unknown"
                      className="size-6 rounded-full outline outline-2 outline-offset-[-1px] outline-slate-300"
                    />
                    <span className="text-left text-neutral-700 text-xl font-medium font-['Pretendard'] leading-loose">
                      알 수 없음
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="authorType"
                      value="self"
                      className="size-6 rounded-full outline outline-2 outline-offset-[-1px] outline-slate-300"
                    />
                    <span className="text-left text-neutral-700 text-xl font-medium font-['Pretendard'] leading-loose">
                      본인
                    </span>
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="저자 이름 입력"
                  className="w-[640px] h-16 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose"
                />
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="text-left text-neutral-700 text-xl font-semibold font-['Pretendard'] leading-loose">
                출처
              </div>
              <div className="size- flex flex-col justify-start items-start gap-4">
                <input
                  type="text"
                  placeholder="출처 제목 입력"
                  className="w-[640px] h-16 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose"
                />
                <input
                  type="url"
                  placeholder="URL (ex. https://www.website.com)"
                  className="w-[640px] h-16 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose"
                />
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="text-left text-neutral-700 text-xl font-semibold font-['Pretendard'] leading-loose">
                태그
              </div>
              <input
                type="text"
                placeholder="입력하여 태그 작성 (최대 10자)"
                maxLength={10}
                className="w-[640px] h-16 px-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-300 text-slate-900 text-xl font-normal font-['Pretendard'] leading-loose"
              />
            </div>
          </div>
          <div
            data-property-1="lg"
            data-property-2="disabled"
            data-property-3="solid"
            className="self-stretch h-16 px-4 bg-slate-300 rounded-xl inline-flex justify-center items-center gap-2"
          >
            <div className="text-left text-white text-xl font-semibold font-['Pretendard'] leading-loose">
              작성 완료
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
