'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/features/users/services/userService';
import type { ProfileFormValues as ProfileForm, User as UserDTO } from '@/shared/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import { User, Mail, Shield, Calendar, Award } from 'lucide-react';

const profileSchema = z.object({
  fullName: z.string().trim().min(1, 'Họ và tên không được để trống'),
  email: z.string().email('Email không hợp lệ'),
});

export default function ProfilePage() {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery<UserDTO>({
    queryKey: ['profile'],
    queryFn: userService.getProfile,
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (user) {
      reset({ fullName: user.fullName || '', email: user.email });
    }
  }, [user, reset]);

  const updateMutation = useMutation({
    mutationFn: (body: ProfileForm) => userService.updateProfile(body),
    onSuccess: (res) => {
      queryClient.setQueryData(['profile'], res);
      const localUser = JSON.parse(localStorage.getItem('user') || '{}');
      localUser.email = res.email;
      localUser.fullName = res.fullName;
      localStorage.setItem('user', JSON.stringify(localUser));
      toast.success('Cập nhật thông tin thành công.');
    },
    onError: () => {
      toast.error('Cập nhật thông tin thất bại.');
    }
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-sm text-slate-400 font-medium">Đang tải hồ sơ...</p>
      </div>
    );
  }

  const isAdmin = user?.role === 'ROLE_ADMIN';
  const userInitial = user?.fullName ? user.fullName.charAt(0).toUpperCase() : (user?.username ? user.username.charAt(0).toUpperCase() : 'U');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Hồ sơ cá nhân</h1>
        <p className="text-sm text-slate-500 mt-1">Quản lý thông tin tài khoản và cấu hình bảo mật liên lạc</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Left Side: Avatar Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20 font-black text-white text-3xl mb-4 relative">
            {userInitial}
            <span className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-4 border-white rounded-full" title="Đang trực tuyến"></span>
          </div>
          <h2 className="font-bold text-slate-800 text-lg leading-tight">{user?.fullName || user?.username}</h2>
          <p className="text-xs text-slate-400 mt-1">@{user?.username}</p>
          <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mt-3 ${
            isAdmin ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-blue-50 text-blue-600 border-blue-100'
          }`}>
            {isAdmin ? <Shield className="w-3 h-3" /> : <Award className="w-3 h-3" />}
            <span>{isAdmin ? 'Admin' : 'Học viên'}</span>
          </span>
          <p className="text-xs text-slate-400 mt-4 leading-relaxed">
            Học viên tích cực tại LMS Hub. Tham gia học hỏi và xây dựng tương lai.
          </p>
        </div>

        {/* Right Side: Account Details & Edit Profile */}
        <div className="md:col-span-2 space-y-6">
          {/* Account Details Box */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-3">Chi tiết tài khoản</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <div className="w-9 h-9 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Họ và tên</p>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{user?.fullName || '—'}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-9 h-9 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tên tài khoản</p>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{user?.username}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-9 h-9 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Địa chỉ Email</p>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{user?.email}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-9 h-9 bg-slate-50 text-slate-500 rounded-xl flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày tham gia</p>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    }) : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Update Profile Form */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-3 mb-6">Cập nhật thông tin cá nhân</h3>

            <form onSubmit={handleSubmit((d) => updateMutation.mutate(d))} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Họ và tên *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-5 h-5" />
                  </span>
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder="Nhập họ và tên đầy đủ..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm"
                  />
                </div>
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Địa chỉ Email *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </span>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="example@email.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email.message}</p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={updateMutation.isPending}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-blue-500/10 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {updateMutation.isPending ? 'Đang lưu...' : 'Lưu thông tin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
