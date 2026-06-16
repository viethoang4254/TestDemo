'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/features/dashboard/services/dashboardService';
import Link from 'next/link';
import {
  Users,
  BookOpen,
  GraduationCap,
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  Sparkles
} from 'lucide-react';

export default function DashboardPage() {
  const { data: parsedUser } = useQuery({
    queryKey: ['current-user'],
    queryFn: () => {
      if (typeof window !== 'undefined') {
        return JSON.parse(localStorage.getItem('user') || '{}');
      }
      return {};
    },
  });

  const isAdmin = parsedUser?.roles?.includes('ROLE_ADMIN');

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: dashboardService.getDashboardStats,
    enabled: !!isAdmin,
  });

  if (!isAdmin) {
    return (
      <div className="space-y-8 animate-fade-in">
        {/* Welcome Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-10 shadow-lg shadow-blue-500/10 text-white">
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 hidden md:block">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
              <path d="M0,100 C30,40 70,60 100,0 L100,100 Z" fill="currentColor"></path>
            </svg>
          </div>
          <div className="relative max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold mb-4 text-blue-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cá nhân hóa cho bạn</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Chào mừng trở lại, {parsedUser?.fullName || parsedUser?.username}!
            </h1>
            <p className="mt-3 text-blue-100 text-sm md:text-base leading-relaxed">
              Khám phá và mở khóa tiềm năng của bạn cùng hệ thống học tập LMS Hub. Các khóa học lập trình và phát triển Web mới nhất đã sẵn sàng.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/dashboard/browse-courses"
                className="bg-white text-blue-700 hover:bg-slate-50 px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-slate-900/5 transition-all flex items-center gap-1.5 active:scale-[0.98]"
              >
                <span>Xem khóa học</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/my-courses"
                className="bg-blue-500/30 hover:bg-blue-500/40 text-white border border-white/20 px-5 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-[0.98]"
              >
                Khóa học của tôi
              </Link>
            </div>
          </div>
        </div>

        {/* Suggestion & Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-sm">Học tập không giới hạn</h3>
              <p className="text-xs text-slate-500 mt-1">Duyệt qua hơn 50+ khóa học lập trình, quản trị dự án, thiết kế cơ sở dữ liệu chuyên sâu.</p>
              <Link href="/courses" className="text-xs font-semibold text-blue-600 hover:text-blue-700 mt-3 flex items-center gap-1">
                Tìm hiểu thêm <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-sm">Nhận chứng chỉ uy tín</h3>
              <p className="text-xs text-slate-500 mt-1">Được cấp chứng chỉ số hoàn thành khóa học từ giảng viên chuyên gia sau khi hoàn thành.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-sm">Tự do phân phối thời gian</h3>
              <p className="text-xs text-slate-500 mt-1">Học trực tuyến hoàn toàn chủ động, tương thích trên mọi thiết bị và hệ điều hành.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard stats configuration
  const adminStatsItems = [
    {
      title: 'Total Users',
      value: stats?.users ?? 0,
      color: 'blue',
      icon: Users,
      href: '/dashboard/users',
      sparkline: [20, 25, 23, 27, 30, 28, 35],
      growth: '+14%'
    },
    {
      title: 'Total Courses',
      value: stats?.courses ?? 0,
      color: 'emerald',
      icon: BookOpen,
      href: '/dashboard/courses',
      sparkline: [5, 8, 12, 10, 15, 14, 18],
      growth: '+8%'
    },
    {
      title: 'Total Enrollments',
      value: stats?.enrollments ?? 0,
      color: 'amber',
      icon: GraduationCap,
      href: '/dashboard/enrollments',
      sparkline: [15, 30, 25, 45, 42, 50, 58],
      growth: '+22%'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Tổng quan thông số hệ thống và thống kê tương tác</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {adminStatsItems.map((item) => {
          const Icon = item.icon;
          const isBlue = item.color === 'blue';
          const isEmerald = item.color === 'emerald';

          let colorClasses = {
            iconBg: 'bg-blue-50 text-blue-600',
            stroke: '#2563eb',
            badge: 'bg-blue-50 text-blue-700 border-blue-100'
          };
          if (isEmerald) {
            colorClasses = {
              iconBg: 'bg-emerald-50 text-emerald-600',
              stroke: '#059669',
              badge: 'bg-emerald-50 text-emerald-700 border-emerald-100'
            };
          } else if (item.color === 'amber') {
            colorClasses = {
              iconBg: 'bg-amber-50 text-amber-600',
              stroke: '#d97706',
              badge: 'bg-amber-50 text-amber-700 border-amber-100'
            };
          }

          return (
            <div
              key={item.title}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.title}</span>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colorClasses.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-3xl font-extrabold text-slate-800 tracking-tight">
                    {stats ? item.value : '...'}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${colorClasses.badge}`}>
                    {item.growth}
                  </span>
                </div>
              </div>

              {/* Sparkline Graphic (SVG) */}
              <div className="mt-6 h-12 w-full flex items-end">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path
                    d={`M 0,${30 - item.sparkline[0]} 
                        L 16,${30 - item.sparkline[1]} 
                        L 32,${30 - item.sparkline[2]} 
                        L 48,${30 - item.sparkline[3]} 
                        L 64,${30 - item.sparkline[4]} 
                        L 80,${30 - item.sparkline[5]} 
                        L 100,${30 - item.sparkline[6]}`}
                    fill="none"
                    stroke={colorClasses.stroke}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={`M 0,${30 - item.sparkline[0]} 
                        L 16,${30 - item.sparkline[1]} 
                        L 32,${30 - item.sparkline[2]} 
                        L 48,${30 - item.sparkline[3]} 
                        L 64,${30 - item.sparkline[4]} 
                        L 80,${30 - item.sparkline[5]} 
                        L 100,${30 - item.sparkline[6]}
                        L 100,30 L 0,30 Z`}
                    fill={`url(#grad-${item.color})`}
                    opacity="0.06"
                  />
                  <defs>
                    <linearGradient id={`grad-${item.color}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={colorClasses.stroke} />
                      <stop offset="100%" stopColor={colorClasses.stroke} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-500">So với tháng trước</span>
                <Link
                  href={item.href}
                  className="font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Chi tiết</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Decorative Grid placeholder chart */}
      {/* <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-bold text-slate-800">Hoạt động đăng ký gần đây</h3>
            <p className="text-xs text-slate-400">Xu hướng lượt đăng ký khóa học theo thời gian</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="inline-block w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
            <span>Lượt Enrollment</span>
          </div>
        </div>
        <div className="h-64 flex items-end gap-3 px-2 border-b border-l border-slate-100">
          {[40, 20, 60, 45, 90, 65, 80, 55, 70, 85, 100, 120].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
              <div 
                className="w-full bg-slate-100 group-hover:bg-blue-600 rounded-t-md transition-all duration-300 relative"
                style={{ height: `${h * 1.5}px` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-semibold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-sm pointer-events-none">
                  {h} Lượt
                </div>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 select-none">Tháng {i + 1}</span>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
}
