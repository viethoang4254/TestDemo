'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/features/users/services/userService';
import type { User as UserDTO } from '@/shared/types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Search, Trash2, ChevronLeft, ChevronRight, UserCheck, Shield } from 'lucide-react';

export default function UsersPage() {
  const [page, setPage] = useState(0);
  const queryClient = useQueryClient();
  const currentUser = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : {};

  const { data, isLoading } = useQuery({
    queryKey: ['users', page],
    queryFn: () => userService.getUsers({ page, size: 10 }),
  });

  const changeRoleMutation = useMutation({
    mutationFn: ({ id, role }: { id: number; role: string }) => userService.changeRole(id, role),
    onSuccess: () => { 
      queryClient.invalidateQueries({ queryKey: ['users'] }); 
      toast.success('Cập nhật vai trò thành công!'); 
    },
    onError: () => toast.error('Không thể cập nhật vai trò'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => userService.deleteUser(id),
    onSuccess: () => { 
      queryClient.invalidateQueries({ queryKey: ['users'] }); 
      toast.success('Đã xóa người dùng!'); 
    },
    onError: () => toast.error('Không thể xóa người dùng'),
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">User Management</h1>
        <p className="text-sm text-slate-500 mt-1">Xem, phân quyền và quản lý tài khoản người dùng trong hệ thống</p>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        {/* Table Header Filter */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Danh sách học viên</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600">
              {data?.totalElements ?? 0}
            </span>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm text-slate-400 font-medium">Đang tải danh sách người dùng...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Thông tin', 'Địa chỉ Email', 'Vai trò', 'Ngày tham gia', 'Thay đổi quyền', 'Thao tác'].map((h, i) => (
                    <th key={h} className={`p-4 text-xs font-bold text-slate-400 uppercase tracking-wider ${i === 0 ? 'pl-6' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data?.content?.map((u: UserDTO) => {
                  const isSelf = u.username === currentUser?.username;
                  const isAdmin = u.role === 'ROLE_ADMIN';
                  const userInitial = u.fullName ? u.fullName.charAt(0).toUpperCase() : (u.username ? u.username.charAt(0).toUpperCase() : 'U');
                  
                  return (
                    <tr key={u.id} className={`hover:bg-slate-50/50 transition-colors ${isSelf ? 'bg-blue-50/20' : ''}`}>
                      {/* Username column */}
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${
                            isAdmin ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                          }`}>
                            {userInitial}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                              <span>{u.fullName || u.username}</span>
                              {isSelf && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-md border border-blue-100">
                                  Tôi
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-400">@{u.username} (ID: #{u.id})</p>
                          </div>
                        </div>
                      </td>

                      {/* Email column */}
                      <td className="p-4 text-sm text-slate-600 font-medium">
                        {u.email}
                      </td>

                      {/* Role Badge column */}
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${
                          isAdmin 
                            ? 'bg-rose-50 text-rose-600 border-rose-100' 
                            : 'bg-blue-50 text-blue-600 border-blue-100'
                        }`}>
                          {isAdmin ? <Shield className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                          <span>{isAdmin ? 'Admin' : 'User'}</span>
                        </span>
                      </td>

                      {/* CreatedAt column */}
                      <td className="p-4 text-xs text-slate-500 font-medium">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString('vi-VN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : '—'}
                      </td>

                      {/* Change Role Selection column */}
                      <td className="p-4">
                        {isSelf ? (
                          <span className="text-xs text-slate-400 font-medium italic">— Không thể đổi —</span>
                        ) : (
                          <select
                            defaultValue={isAdmin ? 'admin' : 'user'}
                            onChange={(e) => {
                              if (confirm(`Thay đổi vai trò của "${u.username}" thành ${e.target.value.toUpperCase()}?`)) {
                                changeRoleMutation.mutate({ id: u.id, role: e.target.value });
                              }
                            }}
                            className="border border-slate-200 rounded-xl p-1.5 text-xs font-semibold bg-white text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all cursor-pointer"
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        )}
                      </td>

                      {/* Action column */}
                      <td className="p-4">
                        {isSelf ? (
                          <span className="text-xs text-slate-400 font-medium italic">—</span>
                        ) : (
                          <button 
                            onClick={() => { if (confirm(`Xác nhận xóa tài khoản "${u.username}"?`)) deleteMutation.mutate(u.id); }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            title="Xóa User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Pagination Filter */}
        {!isLoading && data && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
            <span className="text-xs text-slate-500 font-medium">
              Trang {(data?.number ?? 0) + 1} / {Math.max(1, data?.totalPages || 1)} ({data?.totalElements ?? 0} người dùng)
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
    </div>
  );
}
