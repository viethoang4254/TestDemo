'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { courseService } from '@/features/courses/services/courseService';
import { enrollmentService } from '@/features/enrollments/services/enrollmentService';
import type { Course as CourseDTO } from '@/shared/types';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  Calendar,
  ArrowLeft,
  Clock,
  Infinity as InfinityIcon,
  Award,
  CheckCircle2,
  ShieldCheck,
  BookOpen
} from 'lucide-react';

export default function DashboardCourseDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();

  const { data: course, isLoading } = useQuery<CourseDTO>({
    queryKey: ['public-course-detail', id],
    queryFn: () => courseService.getCourseById(String(id)),
    enabled: !!id,
  });

  const enrollMutation = useMutation({
    mutationFn: () => enrollmentService.enrollInCourse(Number(id)),
    onSuccess: () => {
      toast.success('Đăng ký khóa học thành công! Hãy vào My Courses để bắt đầu học.');
      router.push('/dashboard/my-courses');
    },
    onError: (err: unknown) => {
      const errMsg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Có lỗi xảy ra khi đăng ký.';
      toast.error(errMsg);
    }
  });

  const handleEnroll = () => {
    enrollMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-sm text-slate-400 font-medium">Đang tải thông tin chi tiết...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="bg-white border border-slate-200/80 p-12 rounded-2xl text-center flex flex-col items-center justify-center shadow-sm">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
          <BookOpen className="w-8 h-8" />
        </div>
        <p className="text-slate-700 font-bold mb-4">Không tìm thấy khóa học này.</p>
        <Link href="/dashboard/browse-courses" className="bg-blue-650 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md">
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <Link
        href="/dashboard/browse-courses"
        className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại danh sách khóa học</span>
      </Link>

      {/* 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg border border-blue-100">
                Chương trình đào tạo
              </span>
              <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-800 leading-tight mt-4 font-sans">
                {course.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-400 font-semibold">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Đăng tải: {new Date(course.createdAt).toLocaleDateString('vi-VN')}
                </span>
                <span>•</span>
                <span>Mã số: #{course.id}</span>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Description */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-800 text-sm">Mô tả chi tiết khóa học</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {course.description || 'Chương trình học tập chi tiết của khóa học.'}
              </p>
            </div>

            <hr className="border-slate-100" />

            {/* Core outcomes section */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Bạn sẽ học được gì từ khóa học này?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 font-semibold">
                {[
                  'Nắm vững kiến thức nền tảng và nâng cao',
                  'Thực hành dự án thực tế định hướng nghề nghiệp',
                  'Giải quyết các bài toán tối ưu thực tiễn',
                  'Được hỗ trợ trực tiếp từ giảng viên trợ giảng',
                ].map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky checkout card */}
        <div className="lg:sticky lg:top-24">
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-md overflow-hidden p-6 space-y-6">
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Học phí trọn gói</p>
              <p className="text-3xl font-black text-blue-600 mt-1">
                {course.price > 0
                  ? new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND',
                  }).format(course.price)
                  : 'Miễn phí'}
              </p>
            </div>

            <button
              onClick={handleEnroll}
              disabled={enrollMutation.isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {enrollMutation.isPending ? 'Đang xử lý đăng ký...' : 'Đăng ký học ngay'}
            </button>

            <hr className="border-slate-100" />

            {/* Course Features List */}
            <div className="space-y-4">
              <p className="text-xs text-slate-700 font-bold uppercase tracking-wider">Khóa học này bao gồm:</p>
              <div className="space-y-3 text-xs text-slate-500 font-semibold">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Học trực tuyến mọi lúc, mọi nơi</span>
                </div>
                <div className="flex items-center gap-2">
                  <InfinityIcon className="w-4 h-4 text-slate-400" />
                  <span>Quyền truy cập học tập trọn đời</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-slate-400" />
                  <span>Chứng chỉ hoàn thành chương trình</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-400" />
                  <span>Cam kết bảo đảm chất lượng đào tạo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
