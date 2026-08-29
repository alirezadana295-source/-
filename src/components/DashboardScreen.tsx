import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Mic,
  Bell,
  Users,
  LogOut,
  Plus,
  Upload,
  Search,
  MoreVertical,
  TrendingUp,
  Database,
  HardDrive,
  Trash2,
  Edit2,
  CheckCircle,
  Clock,
  Eye,
  MessageSquare,
  Inbox
} from 'lucide-react';
import { INITIAL_ADMIN_ROWS } from '../data/mockData';
import { ActiveTab, AdminRow } from '../types';

interface DashboardScreenProps {
  setActiveTab: (tab: ActiveTab) => void;
  onShowToast: (msg: string) => void;
  onLogout?: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  setActiveTab,
  onShowToast,
  onLogout
}) => {
  const [activeSidebarItem, setActiveSidebarItem] = useState<string>('dashboard');
  const [rows, setRows] = useState<AdminRow[]>(INITIAL_ADMIN_ROWS);
  const [searchFilter, setSearchFilter] = useState('');
  const [newContentModalOpen, setNewContentModalOpen] = useState(false);
  const [uploadAudioModalOpen, setUploadAudioModalOpen] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('سخنرانی');
  const [newStatus, setNewStatus] = useState('منتشر شده');

  const handleDeleteRow = (id: string) => {
    setRows(rows.filter((r) => r.id !== id));
    onShowToast('مورد با موفقیت حذف شد');
  };

  const handleAddContent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newRow: AdminRow = {
      id: `row-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      status: newStatus,
      date: new Intl.DateTimeFormat('fa-IR').format(new Date()),
      reads: '۰'
    };

    setRows([newRow, ...rows]);
    setNewTitle('');
    setNewContentModalOpen(false);
    onShowToast('محتوای جدید با موفقیت ثبت شد');
  };

  const handleAudioUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadAudioModalOpen(false);
    onShowToast('فایل صوتی بارگذاری و به صف پردازش اضافه شد');
  };

  const filteredRows = rows.filter(
    (r) =>
      r.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.category.toLowerCase().includes(searchFilter.toLowerCase())
  );

  // Dynamic statistics
  const articlesCount = rows.filter((r) => r.category === 'مقاله').length;
  const audioCount = rows.filter((r) => r.category === 'سخنرانی').length;
  const totalViews = rows.reduce((acc, r) => acc + (parseInt(r.reads.replace(/[^\d]/g, ''), 10) || 0), 0);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#f3f4f1]/70">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 1. Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(11,61,46,0.04)] border border-[#edeeeb]">
            <div className="pb-5 mb-5 border-b border-[#edeeeb]">
              <h2 className="text-xl font-bold text-[#00261b]">سلوک بندگی</h2>
              <span className="text-xs text-[#0b3d2e] font-medium bg-[#a9eecd]/40 px-2.5 py-0.5 rounded-full mt-1 inline-block">
                پنل مدیریت پایگاه
              </span>
            </div>

            <nav className="space-y-1.5">
              {[
                { id: 'dashboard', label: 'داشبورد اصلی', icon: LayoutDashboard },
                { id: 'content', label: 'مدیریت مقالات', icon: FileText },
                { id: 'speeches', label: 'سخنرانی‌ها و دروس', icon: Mic },
                { id: 'announcements', label: 'اطلاعیه‌ها و رویدادها', icon: Bell },
                { id: 'comments', label: 'دیدگاه‌ها و پیام‌ها', icon: MessageSquare }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeSidebarItem === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSidebarItem(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#00261b] text-white shadow-sm'
                        : 'text-[#414944] hover:bg-[#f3f4f1] hover:text-[#00261b]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#edeeeb]">
                <button
                  onClick={() => {
                    if (onLogout) {
                      onLogout();
                    } else {
                      setActiveTab('home');
                    }
                  }}
                  id="admin-logout-btn"
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>خروج از حساب مدیریت</span>
                </button>
              </div>
            </nav>

            {/* Storage Metric */}
            <div className="mt-8 p-4 bg-[#f9faf7] rounded-xl border border-[#edeeeb]">
              <div className="flex items-center justify-between text-xs font-bold text-[#414944] mb-2">
                <span className="flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-[#0b3d2e]" /> فضای هاست
                </span>
                <span className="font-mono">۰٪</span>
              </div>
              <div className="w-full bg-[#edeeeb] h-2 rounded-full overflow-hidden">
                <div className="bg-[#0b3d2e] h-full rounded-full" style={{ width: '0%' }} />
              </div>
              <p className="text-[11px] text-[#717974] mt-2">۰ گیگابایت از ۱۰۰ گیگابایت مصرف شده</p>
            </div>
          </aside>

          {/* 2. Main Content Area */}
          <main className="lg:col-span-9 space-y-6">
            {/* Top action header */}
            <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(11,61,46,0.04)] border border-[#edeeeb] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#00261b]">پیشخوان مدیریت آثار</h1>
                <p className="text-xs text-[#717974] mt-1">مدیریت مطالب، بیانات، مقالات و اطلاعیه‌ها</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setUploadAudioModalOpen(true)}
                  id="admin-upload-audio-btn"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3f4f1] text-[#00261b] hover:bg-[#e7e8e6] text-xs font-bold transition-colors"
                >
                  <Upload className="w-4 h-4 text-[#0b3d2e]" />
                  <span>آپلود صوت</span>
                </button>

                <button
                  onClick={() => setNewContentModalOpen(true)}
                  id="admin-new-content-btn"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b3d2e] text-white hover:bg-[#00261b] text-xs font-bold shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>محتوای جدید</span>
                </button>
              </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(11,61,46,0.03)] border border-[#edeeeb]">
                <div className="flex items-center justify-between text-[#717974] text-xs mb-2">
                  <span>کل مقالات</span>
                  <FileText className="w-4 h-4 text-[#0b3d2e]" />
                </div>
                <div className="text-2xl font-extrabold text-[#00261b] font-mono">{articlesCount}</div>
                <div className="text-[11px] text-[#717974] mt-2 flex items-center gap-1 font-medium">
                  آماده درج محتوا
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(11,61,46,0.03)] border border-[#edeeeb]">
                <div className="flex items-center justify-between text-[#717974] text-xs mb-2">
                  <span>فایل‌های صوتی</span>
                  <Mic className="w-4 h-4 text-[#0b3d2e]" />
                </div>
                <div className="text-2xl font-extrabold text-[#00261b] font-mono">{audioCount}</div>
                <div className="text-[11px] text-[#717974] mt-2 flex items-center gap-1 font-medium">
                  آماده بارگذاری درس
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(11,61,46,0.03)] border border-[#edeeeb]">
                <div className="flex items-center justify-between text-[#717974] text-xs mb-2">
                  <span>بازدید کل</span>
                  <Eye className="w-4 h-4 text-[#0b3d2e]" />
                </div>
                <div className="text-2xl font-extrabold text-[#00261b] font-mono">{totalViews}</div>
                <div className="text-[11px] text-[#717974] mt-2 flex items-center gap-1 font-medium">
                  آمار بازدید زنده
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(11,61,46,0.03)] border border-[#edeeeb]">
                <div className="flex items-center justify-between text-[#717974] text-xs mb-2">
                  <span>نظرات در انتظار</span>
                  <MessageSquare className="w-4 h-4 text-[#0b3d2e]" />
                </div>
                <div className="text-2xl font-extrabold text-[#00261b] font-mono">۰</div>
                <div className="text-[11px] text-[#717974] mt-2 font-medium">بدون پیام معلق</div>
              </div>
            </div>

            {/* Content Table */}
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(11,61,46,0.04)] border border-[#edeeeb] overflow-hidden">
              <div className="p-5 border-b border-[#edeeeb] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="font-bold text-lg text-[#00261b]">فهرست آخرین محتواها</h3>
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="جستجو در جدول..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="w-full bg-[#f3f4f1] text-xs text-[#191c1b] px-3 py-2 pr-8 rounded-lg focus:outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-[#717974] absolute right-2.5 top-2.5" />
                </div>
              </div>

              {filteredRows.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#f3f4f1] text-[#0b3d2e] mx-auto flex items-center justify-center mb-3">
                    <Inbox className="w-7 h-7" />
                  </div>
                  <h4 className="font-bold text-[#00261b] mb-1">هیچ محتوایی در جدول وجود ندارد</h4>
                  <p className="text-xs text-[#717974] max-w-sm mx-auto mb-4">
                    تمامی داده‌های پیش‌فرض پاک شده‌اند. با کلیک بر روی «محتوای جدید» می‌توانید اولین عنوان را ثبت کنید.
                  </p>
                  <button
                    onClick={() => setNewContentModalOpen(true)}
                    className="px-4 py-2 bg-[#0b3d2e] text-white text-xs font-bold rounded-xl hover:bg-[#00261b] transition-colors"
                  >
                    افزودن محتوا
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead className="bg-[#f9faf7] text-[#717974] text-xs border-b border-[#edeeeb]">
                      <tr>
                        <th className="py-3 px-4 font-bold">عنوان اثر</th>
                        <th className="py-3 px-4 font-bold">دسته‌بندی</th>
                        <th className="py-3 px-4 font-bold">وضعیت</th>
                        <th className="py-3 px-4 font-bold">تاریخ</th>
                        <th className="py-3 px-4 font-bold">بازدید</th>
                        <th className="py-3 px-4 font-bold text-center">عملیات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#edeeeb]">
                      {filteredRows.map((row) => (
                        <tr key={row.id} className="hover:bg-[#f9faf7]/80 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-[#00261b]">{row.title}</td>
                          <td className="py-3.5 px-4 text-xs text-[#414944]">{row.category}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                                row.status === 'منتشر شده'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-[#717974] font-mono">{row.date}</td>
                          <td className="py-3.5 px-4 text-xs font-mono text-[#414944]">{row.reads}</td>
                          <td className="py-3.5 px-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => onShowToast('ویرایشگر آماده شد')}
                                className="p-1.5 text-gray-400 hover:text-[#0b3d2e] rounded-lg hover:bg-[#edeeeb]"
                                title="ویرایش"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteRow(row.id)}
                                className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* New Content Modal */}
      {newContentModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setNewContentModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[#00261b] mb-4">افزودن محتوای جدید</h3>
            <form onSubmit={handleAddContent} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#414944] mb-1.5">عنوان</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: شرح حدیث معرفت نفس"
                  className="w-full bg-[#f3f4f1] px-3.5 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1.5">دسته‌بندی</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-[#f3f4f1] px-3 py-2 rounded-xl text-sm focus:outline-none"
                  >
                    <option value="سخنرانی">سخنرانی</option>
                    <option value="مقاله">مقاله</option>
                    <option value="اطلاعیه">اطلاعیه</option>
                    <option value="کتابخانه">کتابخانه</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1.5">وضعیت انتشار</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full bg-[#f3f4f1] px-3 py-2 rounded-xl text-sm focus:outline-none"
                  >
                    <option value="منتشر شده">منتشر شده</option>
                    <option value="پیش‌نویس">پیش‌نویس</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#edeeeb]">
                <button
                  type="button"
                  onClick={() => setNewContentModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-[#717974] hover:bg-[#f3f4f1]"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0b3d2e] text-white hover:bg-[#00261b]"
                >
                  ذخیره و انتشار
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Audio Modal */}
      {uploadAudioModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setUploadAudioModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-[#00261b] mb-4">آپلود فایل صوتی جدید</h3>
            <form onSubmit={handleAudioUpload} className="space-y-4">
              <div className="border-2 border-dashed border-[#c0c8c3] rounded-2xl p-8 text-center bg-[#f9faf7] hover:bg-[#f3f4f1] transition-colors cursor-pointer">
                <Upload className="w-10 h-10 text-[#0b3d2e] mx-auto mb-3" />
                <p className="text-sm font-bold text-[#00261b] mb-1">فایل صوتی را اینجا بکشید یا انتخاب کنید</p>
                <p className="text-xs text-[#717974]">فرمت‌های مجاز: MP3, WAV, AAC (حداکثر ۱۰۰ مگابایت)</p>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#edeeeb]">
                <button
                  type="button"
                  onClick={() => setUploadAudioModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-[#717974] hover:bg-[#f3f4f1]"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0b3d2e] text-white hover:bg-[#00261b]"
                >
                  شروع بارگذاری
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
