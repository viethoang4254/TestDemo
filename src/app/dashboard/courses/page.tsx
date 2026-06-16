'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { courseService } from '@/features/courses/services/courseService';
import type { Course as CourseDTO, CourseFormValues as CourseForm } from '@/shared/types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight, X, BookOpen } from 'lucide-react';

const defaultForm: CourseForm = { title: '', description: '', price: 0 };

export default function CoursesPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editCourse, setEditCourse] = useState<CourseDTO | null>(null);
  const [form, setForm] = useState<CourseForm>(defaultForm);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['courses', page, search],
    queryFn: () => courseService.getCourses({ page, size: 10, search }),
  });

  const createMutation = useMutation({
    mutationFn: (body: CourseForm) => courseService.createCourse(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      toast.success('Thêm khóa học thành công!');
      closeModal();
    },
    onError: () => toast.error('Không thể thêm khóa học')
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: number; body: CourseForm }) => courseService.updateCourse(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      toast.success('Cập nhật khóa học thành công!');
      closeModal();
    },
    onError: () => toast.error('Cập nhật thất bại')
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => courseService.deleteCourse(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      toast.success('Đã xóa khóa học!');
    },
    onError: () => toast.error('Không thể xóa khóa học')
  });

  const openAdd = () => { setEditCourse(null); setForm(defaultForm); setShowModal(true); };
  const openEdit = (c: CourseDTO) => { setEditCourse(c); setForm({ title: c.title, description: c.description, price: c.price }); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditCourse(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, title: form.title.trim(), description: form.description.trim() };
    if (editCourse) {
      updateMutation.mutate({ id: editCourse.id, body: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Course Management</h1>
          <p className="text-sm text-slate-500 mt-1">Đăng tải, chỉnh sửa thông tin chi tiết và học phí của các khóa học</p>
        </div>
        <button
          onClick={openAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/15 font-semibold text-sm hover:shadow-blue-500/25 active:scale-[0.98] transition-all flex items-center gap-1.5 self-stretch sm:self-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm khóa học</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        {/* Search Header */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Danh sách khóa học</span>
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
              placeholder="Tìm kiếm khóa học..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 w-full sm:w-56"
            />
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm text-slate-400 font-medium">Đang tải danh sách khóa học...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Tên khóa học', 'Mô tả', 'Học phí', 'Ngày tạo', 'Thao tác'].map((h, i) => (
                    <th key={h} className={`p-4 text-xs font-bold text-slate-400 uppercase tracking-wider ${i === 0 ? 'pl-6' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data?.content?.map((course: CourseDTO) => (
                  <tr key={course.id} className="hover:bg-slate-50/50 transition-colors group">
                    {/* Title */}
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">

                        <div>
                          <p className="font-semibold text-slate-800 text-sm line-clamp-1">{course.title}</p>
                          <p className="text-xs text-slate-400">ID: #{course.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Description */}
                    <td className="p-4 max-w-xs">
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {course.description || <span className="italic text-slate-300">Chưa có mô tả</span>}
                      </p>
                    </td>

                    {/* Price */}
                    <td className="p-4">
                      <span className="text-sm font-bold text-blue-600">
                        {course.price > 0
                          ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)
                          : <span className="text-emerald-600 font-semibold">Miễn phí</span>
                        }
                      </span>
                    </td>

                    {/* Created At */}
                    <td className="p-4 text-xs text-slate-500 font-medium">
                      {course.createdAt ? new Date(course.createdAt).toLocaleDateString('vi-VN', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      }) : '—'}
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-2 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(course)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          title="Chỉnh sửa"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => { if (confirm(`Xác nhận xóa khóa học "${course.title}"?`)) deleteMutation.mutate(course.id); }}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          title="Xóa khóa học"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {/* Empty state */}
                {data?.content?.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                          <BookOpen className="w-7 h-7" />
                        </div>
                        <p className="text-sm font-semibold text-slate-500">Chưa có khóa học nào</p>
                        <p className="text-xs text-slate-400">Bấm &quot;Thêm khóa học&quot; để bắt đầu tạo chương trình đào tạo</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && data && data.totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
            <span className="text-xs text-slate-500 font-medium">
              Trang {(data?.number ?? 0) + 1} / {Math.max(1, data?.totalPages || 1)} ({data?.totalElements ?? 0} khóa học)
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
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 z-10">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {editCourse ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {editCourse ? `Đang chỉnh sửa: ${editCourse.title}` : 'Điền thông tin để tạo khóa học mới'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Tên khóa học *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nhập tên khóa học"
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-slate-50/50 focus:bg-white"
                  value={form.title}
                  onChange={(e) => setForm(f => ({ ...f, title: e.target.value }))}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Mô tả khóa học
                </label>
                <textarea
                  rows={4}
                  placeholder="Mô tả chi tiết về nội dung và mục tiêu của khóa học..."
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-slate-50/50 focus:bg-white resize-none"
                  value={form.description}
                  onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))}
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Học phí (VNĐ) — để trống hoặc nhập 0 = Miễn phí
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Nhập số tiền, ví dụ: 150000"
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 bg-slate-50/50 focus:bg-white"
                  value={form.price === 0 ? '' : form.price}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/[^0-9]/g, '');
                    setForm(f => ({ ...f, price: raw === '' ? 0 : parseInt(raw, 10) }));
                  }}
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 active:scale-[0.98] transition-all"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-500/10 active:scale-[0.98] disabled:opacity-50 transition-all"
                >
                  {createMutation.isPending || updateMutation.isPending
                    ? 'Đang lưu...'
                    : editCourse ? 'Cập nhật' : 'Tạo khóa học'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
