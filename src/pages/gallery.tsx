import React from "react";
import Layout from "@/components/Layout/Layout";

export default function Gallery() {
  const galleryItems = [
    { id: 1, title: "일출의 순간", date: "2024.01.15", category: "자연" },
    { id: 2, title: "가족의 미소", date: "2024.01.14", category: "가족" },
    { id: 3, title: "도시의 밤", date: "2024.01.13", category: "도시" },
    { id: 4, title: "커피 한 잔", date: "2024.01.12", category: "일상" },
    { id: 5, title: "꽃이 피는 봄", date: "2024.01.11", category: "자연" },
    { id: 6, title: "친구들과", date: "2024.01.10", category: "친구" },
    { id: 7, title: "여행의 추억", date: "2024.01.09", category: "여행" },
    { id: 8, title: "책과 함께", date: "2024.01.08", category: "일상" },
    { id: 9, title: "바다의 파도", date: "2024.01.07", category: "자연" },
  ];

  const categories = ["전체", "자연", "가족", "도시", "일상", "친구", "여행"];

  return (
    <Layout>
      <div className="bg-white">
        {/* Header Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-black-900 mb-6">
                갤러리
              </h1>
              <p className="text-xl text-black-600 max-w-3xl mx-auto">
                아름다운 순간들이 담긴 갤러리를 둘러보세요. 각 순간의 이야기를
                발견해보세요.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-white border-b border-line-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    category === "전체"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-black-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
                >
                  <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center relative overflow-hidden">
                    <svg
                      className="w-16 h-16 text-blue-400 group-hover:scale-110 transition-transform"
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
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                      <button className="opacity-0 group-hover:opacity-100 bg-white bg-opacity-90 text-black-900 px-4 py-2 rounded-lg font-medium transition-all duration-300">
                        자세히 보기
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-black-900 truncate">
                        {item.title}
                      </h3>
                      <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm text-black-600">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Load More Section */}
        <section className="py-12 bg-background-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              더 많은 갤러리 보기
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
