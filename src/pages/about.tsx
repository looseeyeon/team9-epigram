import React from "react";
import Layout from "@/components/Layout/Layout";

export default function About() {
  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-black-900 mb-6">
              에피그램에 대해
            </h1>
            <p className="text-xl text-black-600 leading-relaxed">
              우리는 아름다운 순간들을 의미 있게 기록하고 공유하는 것을 목표로
              합니다.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-black-900 mb-6">
                  우리의 미션
                </h2>
                <p className="text-lg text-black-600 mb-6 leading-relaxed">
                  에피그램은 단순한 사진 저장소가 아닙니다. 우리는 당신의 소중한
                  순간들을 아름답고 의미 있게 기록하고, 그 순간들이 가진
                  이야기를 세상과 나눌 수 있도록 돕는 플랫폼입니다.
                </p>
                <p className="text-lg text-black-600 leading-relaxed">
                  모든 순간은 특별합니다. 그 순간을 포착하고, 정리하고, 공유하는
                  과정에서 더욱 소중한 추억이 되도록 우리는 최선을 다합니다.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                      className="w-12 h-12 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-black-900 mb-4">
                    아름다운 순간
                  </h3>
                  <p className="text-black-600">
                    일상의 소중한 순간들을 아름답게 기록하세요
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-background-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-black-900 mb-4">
                우리의 가치
              </h2>
              <p className="text-lg text-black-600 max-w-2xl mx-auto">
                에피그램이 추구하는 핵심 가치들을 소개합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <div className="w-16 h-16 bg-illust-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-illust-green"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-black-900 mb-4">
                  진정성
                </h3>
                <p className="text-black-600">
                  모든 순간의 진정한 가치를 인정하고, 그 순간이 가진 의미를
                  존중합니다.
                </p>
              </div>

              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-black-900 mb-4">
                  혁신
                </h3>
                <p className="text-black-600">
                  새로운 기술과 아이디어로 더 나은 사용자 경험을 제공합니다.
                </p>
              </div>

              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <div className="w-16 h-16 bg-illust-yellow/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-illust-yellow"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-black-900 mb-4">
                  사랑
                </h3>
                <p className="text-black-600">
                  사용자와 그들의 소중한 순간들에 대한 진심 어린 관심을
                  갖습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-black-900 mb-4">
                팀 소개
              </h2>
              <p className="text-lg text-black-600 max-w-2xl mx-auto">
                에피그램을 만들어가는 열정적인 팀원들을 만나보세요.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "김에피",
                  role: "프로젝트 리더",
                  description:
                    "사용자 경험에 대한 깊은 이해를 바탕으로 프로젝트를 이끌어갑니다.",
                },
                {
                  name: "이그램",
                  role: "개발자",
                  description:
                    "최신 기술을 활용하여 안정적이고 빠른 서비스를 구현합니다.",
                },
                {
                  name: "박디자인",
                  role: "UI/UX 디자이너",
                  description:
                    "아름답고 직관적인 인터페이스 디자인을 담당합니다.",
                },
              ].map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 text-center shadow-sm"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">
                      {member.name[0]}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-black-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-black-600 text-sm">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
