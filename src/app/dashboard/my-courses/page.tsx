'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentService } from '@/features/enrollments/services/enrollmentService';
import type { Enrollment as EnrollmentDTO } from '@/shared/types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { Calendar, Play, Trash2, GraduationCap, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

export default function MyCoursesPage() {
  const [page, setPage] = useState(0);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['my-enrollments', page],
    queryFn: () => enrollmentService.getMyEnrollments({ page, size: 10 }),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: number) => enrollmentService.cancelMyEnrollment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-enrollments'] });
      toast.success('Đã hủy đăng ký khóa học thành công.');
    },
    onError: (err: unknown) => {
      const errorMsg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Không thể hủy đăng ký.';
      toast.error(errorMsg);
    }
  });

  const handleCancel = (id: number, title: string) => {
    if (confirm(`Bạn có chắc chắn muốn hủy đăng ký khóa học "${title}" không?`)) {
      cancelMutation.mutate(id);
    }
  };

  // Predefined decorative gradients for course card placeholders
  const gradients = [
    'from-blue-600 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-purple-500 to-indigo-600',
    'from-rose-500 to-pink-600',
    'from-amber-500 to-orange-600',
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Khóa học của tôi</h1>
          <p className="text-sm text-slate-500 mt-1">Các khóa học bạn đang tham gia học tập</p>
        </div>
        <Link
          href="/dashboard/browse-courses"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/15 font-semibold text-sm hover:shadow-blue-500/25 active:scale-[0.98] transition-all flex items-center gap-1.5 self-stretch sm:self-auto justify-center"
        >
          <BookOpen className="w-4.5 h-4.5" />
          <span>Khám phá thêm khóa học</span>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-2xl border border-slate-200 h-64 animate-pulse"></div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.content?.map((item: EnrollmentDTO, index: number) => {
              const gradient = gradients[index % gradients.length];
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col overflow-hidden group"
                >
                  {/* Decorative Banner */}
                  <div className={`h-24 bg-gradient-to-r ${gradient} p-4 flex flex-col justify-between relative`}>
                    <div className="absolute right-3 bottom-2 opacity-15">
                      <GraduationCap className="w-16 h-16 text-white" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-md self-start">
                      Học viên
                    </span>
                    <span className="text-[10px] font-medium text-blue-100 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Đăng ký ngày {item.enrolledAt ? new Date(item.enrolledAt).toLocaleDateString('vi-VN') : '—'}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                    <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                      {item.courseTitle}
                    </h3>

                    {/* Footer Buttons */}
                    <div className="flex gap-2 pt-2 border-t border-slate-100 mt-auto">
                      <Link
                        href={`/dashboard/browse-courses/${item.courseId}`}
                        className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 active:scale-[0.98]"
                      >
                        <Play className="w-3.5 h-3.5 fill-blue-600" />
                        <span>Đang Cập Nhật</span>
                      </Link>
                      <button
                        onClick={() => handleCancel(item.id, item.courseTitle)}
                        disabled={cancelMutation.isPending}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        title="Hủy đăng ký học"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {data?.content?.length === 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center shadow-sm">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-700">Chưa đăng ký khóa học nào</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                Bạn chưa tham gia bất kỳ chương trình đào tạo nào. Hãy đăng ký khóa học đầu tiên của bạn ngay hôm nay!
              </p>
              <Link
                href="/dashboard/browse-courses"
                className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 active:scale-[0.98] transition-all"
              >
                Khám phá khóa học
              </Link>
            </div>
          )}

          {/* Pagination */}
          {!isLoading && data && data.totalPages > 1 && (
            <div className="flex justify-between items-center mt-6 p-4 bg-white border border-slate-200/80 rounded-2xl shadow-sm">
              <button
                disabled={page === 0}
                onClick={() => setPage(p => p - 1)}
                className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-sm flex items-center gap-1 text-xs font-semibold"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>
              <span className="text-xs text-slate-500 font-medium">
                Trang {page + 1} trên {data.totalPages}
              </span>
              <button
                disabled={data.last}
                onClick={() => setPage(p => p + 1)}
                className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-sm flex items-center gap-1 text-xs font-semibold"
              >
                <span>Sau</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
