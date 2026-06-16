'use client';

import { useQuery } from '@tanstack/react-query';
import { courseService } from '@/features/courses/services/courseService';
import type { Course as CourseDTO } from '@/shared/types';
import { useState } from 'react';
import Link from 'next/link';
import { Search, GraduationCap, ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

export default function BrowseCoursesPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ['public-courses', page, search],
    queryFn: () => courseService.getCourses({ page, size: 9, search }),
  });

  // Decorative gradients for card banners
  const cardGradients = [
    'from-indigo-500 to-blue-600',
    'from-emerald-400 to-teal-600',
    'from-purple-500 to-pink-500',
    'from-orange-400 to-rose-500',
    'from-cyan-500 to-blue-600',
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Info */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">Browse Courses</h1>
        <p className="text-sm text-slate-500 mt-1">Tìm kiếm và đăng ký tham gia các khóa học chất lượng cao</p>
      </div>

      {/* Search Section */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-md relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Tìm kiếm khóa học bạn quan tâm..."
            className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-slate-50/50 focus:bg-white text-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
          />
        </div>
      </div>

      {/* Main Grid Section */}
      <div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-slate-200 h-80"></div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.content?.map((course: CourseDTO, index: number) => {
                const gradient = cardGradients[index % cardGradients.length];
                return (
                  <div
                    key={course.id}
                    className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-slate-300 transition-all duration-300 flex flex-col overflow-hidden group"
                  >
                    {/* Course Card Cover Graphic */}
                    <div className={`h-32 bg-gradient-to-tr ${gradient} p-4 flex flex-col justify-between relative overflow-hidden`}>
                      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-2 translate-y-2">
                        <BookOpen className="w-32 h-32 text-white" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-md self-start border border-white/10">
                        Khóa học
                      </span>
                    </div>

                    {/* Content Body */}
                    <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-slate-800 text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                          {course.description || 'Chương trình giảng dạy chất lượng cao cung cấp kiến thức nền tảng và ứng dụng thực tiễn.'}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-auto">
                        <span className="text-sm font-extrabold text-blue-600">
                          {course.price > 0
                            ? new Intl.NumberFormat('vi-VN', {
                              style: 'currency',
                              currency: 'VND',
                            }).format(course.price)
                            : 'Miễn phí'}
                        </span>

                        <Link
                          href={`/dashboard/browse-courses/${course.id}`}
                          className="inline-flex items-center gap-1 bg-slate-50 text-slate-700 hover:bg-blue-600 hover:text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98] border border-slate-200/50"
                        >
                          <span>Xem chi tiết</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}

              {data?.content?.length === 0 && (
                <div className="col-span-full bg-white p-12 rounded-2xl border border-slate-200 text-center flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-slate-700">Không tìm thấy khóa học</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Chúng tôi không tìm thấy khóa học nào phù hợp với cụm từ tìm kiếm của bạn. Hãy thử từ khóa khác.
                  </p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {data && data.totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-8 bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm max-w-md mx-auto">
                <button
                  disabled={page === 0}
                  onClick={() => setPage(p => p - 1)}
                  className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-xs text-slate-500 font-semibold px-4">
                  Trang {page + 1} / {data.totalPages}
                </span>
                <button
                  disabled={data.last}
                  onClick={() => setPage(p => p + 1)}
                  className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-sm"
                >
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
