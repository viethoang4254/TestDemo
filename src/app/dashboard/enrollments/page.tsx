'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentService } from '@/features/enrollments/services/enrollmentService';
import type { Enrollment as EnrollmentDTO } from '@/shared/types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Search, ChevronLeft, ChevronRight, ClipboardList, Trash2, Calendar } from 'lucide-react';

export default function EnrollmentManagementPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['enrollments', page, search],
    queryFn: () => enrollmentService.getEnrollments({ page, size: 10, search }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => enrollmentService.deleteEnrollment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
      toast.success('Hủy đăng ký khóa học thành công.');
    },
    onError: () => {
      toast.error('Có lỗi xảy ra khi hủy đăng ký.');
    }
  });

  const handleCancelEnrollment = (id: number, username: string, courseTitle: string) => {
    if (confirm(`Bạn có chắc chắn muốn hủy đăng ký khóa "${courseTitle}" của học viên "${username}" không?`)) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Enrollment Management</h1>
        <p className="text-sm text-slate-500 mt-1">Quản lý và cập nhật danh sách học viên đăng ký tham gia các khóa học</p>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        {/* Header Filters */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Danh sách đăng ký</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600">
              {data?.totalElements ?? 0}
            </span>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Tìm học viên hoặc khóa học..."
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all w-full sm:w-64"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm text-slate-400 font-medium">Đang tải lượt đăng ký...</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    {['ID', 'Học viên', 'Khóa học đăng ký', 'Ngày đăng ký', 'Thao tác'].map((h, idx) => (
                      <th key={h} className={`p-4 text-xs font-bold text-slate-400 uppercase tracking-wider ${idx === 0 ? 'pl-6' : ''}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data?.content?.map((enrollment: EnrollmentDTO) => (
                    <tr key={enrollment.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 pl-6 text-sm text-slate-400 font-medium">
                        #{enrollment.id}
                      </td>
                      <td className="p-4 text-sm font-semibold text-slate-800">
                        {enrollment.username}
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg text-xs font-semibold border border-blue-100/50">
                          {enrollment.courseTitle}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{enrollment.enrolledAt ? new Date(enrollment.enrolledAt).toLocaleString('vi-VN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          }) : '—'}</span>
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => handleCancelEnrollment(enrollment.id, enrollment.username, enrollment.courseTitle)}
                          disabled={deleteMutation.isPending}
                          className="inline-flex items-center gap-1 text-xs font-bold text-red-500 hover:text-red-700 hover:bg-red-50 py-1.5 px-3 rounded-xl border border-transparent hover:border-red-100 transition-all disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hủy đăng ký</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {data?.content?.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 px-4">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                  <ClipboardList className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-slate-700">Trống danh sách đăng ký</h3>
                <p className="text-xs text-slate-400 text-center mt-1 max-w-xs">
                  Không tìm thấy lượt đăng ký nào tương ứng với bộ lọc tìm kiếm của bạn.
                </p>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && data && data.totalPages > 1 && (
              <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
                <span className="text-xs text-slate-500 font-medium">
                  Trang {(data?.number ?? 0) + 1} / {data.totalPages} ({data?.totalElements ?? 0} lượt đăng ký)
                </span>
                <div className="flex gap-2">
                  <button
                    disabled={page === 0}
                    onClick={() => setPage(p => p - 1)}
                    className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4 text-slate-600" />
                  </button>
                  <button
                    disabled={data?.last}
                    onClick={() => setPage(p => p + 1)}
                    className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
