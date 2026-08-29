import React, { useState } from 'react';
import { ArrowLeft, Calendar, Megaphone, Sparkles, BookOpen, Mic, Play, ChevronLeft, Volume2, BellOff, Inbox, Shield, Lock } from 'lucide-react';
import { IMAGES, INITIAL_ANNOUNCEMENTS, INITIAL_SPEECHES } from '../data/mockData';
import { ActiveTab, Announcement, Speech } from '../types';

interface HomeScreenProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAbout: () => void;
  onPlaySpeech: (speech: Speech) => void;
  onSelectSpeech: (speech: Speech) => void;
  onOpenAdminLogin: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  setActiveTab,
  onOpenAbout,
  onPlaySpeech,
  onSelectSpeech,
  onOpenAdminLogin
}) => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  const featuredAnnouncement = INITIAL_ANNOUNCEMENTS.find((a) => a.isFeatured) || INITIAL_ANNOUNCEMENTS[0];
  const compactAnnouncements = INITIAL_ANNOUNCEMENTS.filter((a) => a.id !== featuredAnnouncement?.id);

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* 1. Editorial Hero Section */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-12 mb-20 md:mb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center min-h-[65vh]">
          {/* Typography / Copy (40% desktop) */}
          <div className="md:col-span-5 flex flex-col justify-center order-2 md:order-1 text-right">
            <h1 className="text-3xl sm:text-4xl md:text-[46px] font-extrabold text-[#00261b] mb-6 leading-[1.25] tracking-tight">
              پایگاه حفظ و نشر آثار
              <br />
              <span className="text-[#0b3d2e]">آیت الله معصومی</span>
            </h1>

            <p className="text-base sm:text-lg text-[#414944] mb-8 leading-relaxed max-w-md font-normal">
              مجموعه‌ای از دروس، سخنرانی‌ها، و دست‌نوشته‌های اخلاقی و عرفانی در مسیر سلوک الی الله.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <button
                onClick={() => setActiveTab('speeches')}
                id="hero-latest-speeches-btn"
                className="bg-[#0b3d2e] hover:bg-[#00261b] text-white px-7 py-3.5 rounded-xl font-medium text-sm sm:text-base flex items-center gap-2.5 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>مشاهده آخرین بیانات</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenAbout}
                id="hero-about-master-btn"
                className="border-[1.5px] border-[#0b3d2e] text-[#0b3d2e] hover:bg-[#edeeeb] px-7 py-3.5 rounded-xl font-medium text-sm sm:text-base transition-colors duration-300"
              >
                درباره استاد
              </button>
            </div>
          </div>

          {/* Visual Hero Image (60% desktop) */}
          <div className="md:col-span-7 order-1 md:order-2 h-[360px] sm:h-[450px] md:h-[540px] rounded-2xl overflow-hidden relative shadow-2xl shadow-[#0b3d2e]/10 group">
            <img
              src={IMAGES.ayatollahHero}
              alt="پرتره حضرت آیت الله معصومی"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 2. Latest Announcements (آخرین اطلاعیه‌ها) */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-12 mb-24">
        <div className="flex justify-between items-end mb-10 pb-2 border-b border-[#c0c8c3]/20">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#00261b]">آخرین اطلاعیه‌ها</h2>
            <p className="text-xs md:text-sm text-[#717974] mt-1">برنامه‌های پیش رو، جلسات و رویدادهای دفتر</p>
          </div>
          <button
            onClick={() => setActiveTab('home')}
            className="text-sm font-medium text-[#0b3d2e] hover:text-[#00261b] flex items-center gap-1 group transition-all"
          >
            <span>آرشیو اطلاعیه‌ها</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>

        {INITIAL_ANNOUNCEMENTS.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#edeeeb] shadow-[0_4px_20px_rgba(11,61,46,0.02)]">
            <div className="w-16 h-16 rounded-full bg-[#f3f4f1] text-[#0b3d2e] mx-auto flex items-center justify-center mb-4">
              <BellOff className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#00261b] mb-2">اطلاعیه‌ای برای نمایش وجود ندارد</h3>
            <p className="text-sm text-[#717974] max-w-md mx-auto mb-6 leading-relaxed">
              در حال حاضر اطلاعیه یا رویداد جدیدی ثبت نشده است. اطلاعیه‌های جدید پس از ثبت در پنل مدیریت در این بخش قرار می‌گیرند.
            </p>
            <button
              onClick={onOpenAdminLogin}
              className="px-5 py-2.5 bg-[#0b3d2e] text-white text-xs md:text-sm font-medium rounded-xl hover:bg-[#00261b] transition-colors"
            >
              ورود به پنل مدیریت
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Large Announcement Card */}
            {featuredAnnouncement && (
              <div
                onClick={() => setSelectedAnnouncement(featuredAnnouncement)}
                id="featured-announcement-card"
                className="lg:col-span-7 bg-white rounded-2xl shadow-[0_4px_24px_rgba(11,61,46,0.05)] overflow-hidden group cursor-pointer hover:shadow-[0_10px_35px_rgba(11,61,46,0.1)] transition-all duration-300 border border-[#edeeeb]"
              >
                <div className="h-64 sm:h-72 md:h-80 overflow-hidden relative">
                  <img
                    src={featuredAnnouncement.imageUrl || IMAGES.mosqueAnnouncement}
                    alt={featuredAnnouncement.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-[#0b3d2e] shadow-sm">
                    ویژه
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="text-xs text-[#717974] mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#0b3d2e]" />
                    <span>{featuredAnnouncement.date}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#00261b] mb-3 group-hover:text-[#0b3d2e] transition-colors leading-snug">
                    {featuredAnnouncement.title}
                  </h3>
                  <p className="text-sm md:text-[15px] text-[#414944] leading-relaxed line-clamp-2">
                    {featuredAnnouncement.excerpt}
                  </p>
                </div>
              </div>
            )}

            {/* Compact Rows */}
            {compactAnnouncements.length > 0 && (
              <div className="lg:col-span-5 flex flex-col gap-4">
                {compactAnnouncements.map((anc) => (
                  <div
                    key={anc.id}
                    onClick={() => setSelectedAnnouncement(anc)}
                    id={`compact-announcement-${anc.id}`}
                    className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(11,61,46,0.04)] p-5 flex gap-4 hover:-translate-x-1 hover:shadow-[0_8px_30px_rgba(11,61,46,0.08)] transition-all duration-300 cursor-pointer border border-[#edeeeb] items-center"
                  >
                    {anc.imageUrl ? (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0">
                        <img
                          src={anc.imageUrl}
                          alt={anc.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#edeeeb] flex items-center justify-center text-[#0b3d2e] shrink-0">
                        <Megaphone className="w-8 h-8 text-[#0b3d2e]" />
                      </div>
                    )}

                    <div className="flex flex-col justify-center flex-1 min-w-0">
                      <div className="text-xs text-[#717974] mb-1.5 font-mono">{anc.date}</div>
                      <h4 className="text-sm sm:text-base font-bold text-[#00261b] hover:text-[#0b3d2e] line-clamp-2 leading-snug">
                        {anc.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 3. Featured Sermons & Practical Guidance Grid */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-12 mb-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#00261b]">دروس برگزیده سلوک</h2>
            <p className="text-xs md:text-sm text-[#717974] mt-1">گزیده‌ای از بیانات و مباحث معرفتی</p>
          </div>
          <button
            onClick={() => setActiveTab('speeches')}
            className="text-sm font-medium text-[#0b3d2e] flex items-center gap-1 hover:gap-2 transition-all"
          >
            <span>همه بیانات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {INITIAL_SPEECHES.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#edeeeb] shadow-[0_4px_20px_rgba(11,61,46,0.02)]">
            <div className="w-16 h-16 rounded-full bg-[#f3f4f1] text-[#0b3d2e] mx-auto flex items-center justify-center mb-4">
              <Inbox className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#00261b] mb-2">هنوز درسی ثبت نشده است</h3>
            <p className="text-sm text-[#717974] max-w-md mx-auto mb-6 leading-relaxed">
              دروس و سخنرانی‌های جدید پس از انتشار در پیشخوان مدیریت در این قسمت نمایش داده خواهند شد.
            </p>
            <button
              onClick={onOpenAdminLogin}
              className="px-5 py-2.5 bg-[#0b3d2e] text-white text-xs md:text-sm font-medium rounded-xl hover:bg-[#00261b] transition-colors"
            >
              افزودن درس جدید
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_SPEECHES.slice(0, 3).map((speech) => (
              <div
                key={speech.id}
                className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(11,61,46,0.04)] border border-[#edeeeb] flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-[#a9eecd]/30 text-[#00261b] rounded-full text-xs font-medium">
                      {speech.category}
                    </span>
                    <span className="text-xs text-[#717974]">{speech.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#00261b] mb-2">{speech.title}</h3>
                  <p className="text-sm text-[#414944] leading-relaxed line-clamp-3 mb-6">
                    {speech.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#edeeeb]">
                  <button
                    onClick={() => onPlaySpeech(speech)}
                    className="flex items-center gap-2 text-xs font-bold text-[#0b3d2e] hover:text-[#00261b]"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#0b3d2e] text-white flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </div>
                    <span>شنیدن صوت</span>
                  </button>
                  <button
                    onClick={() => {
                      onSelectSpeech(speech);
                      setActiveTab('speeches');
                    }}
                    className="text-xs text-[#717974] hover:text-[#00261b]"
                  >
                    مطالعه متن ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Admin Management Section at the end of Home Page */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-12 mb-8">
        <div className="bg-gradient-to-r from-[#00261b] to-[#0b3d2e] rounded-3xl p-8 md:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#a9eecd]/20">
          <div className="flex items-center gap-5 text-right">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-[#a9eecd] shrink-0 backdrop-blur-sm border border-white/10">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-1.5">پیشخوان و پنل مدیریت پایگاه</h3>
              <p className="text-xs md:text-sm text-white/75 leading-relaxed">
                ورود به بخش مدیریت جهت بارگذاری بیانات، مقالات، فایل‌های صوتی و ویرایش اطلاعیه‌ها
              </p>
            </div>
          </div>

          <button
            onClick={onOpenAdminLogin}
            id="home-bottom-admin-btn"
            className="shrink-0 bg-[#a9eecd] hover:bg-[#8ee4bc] text-[#00261b] px-7 py-3.5 rounded-xl font-bold text-sm md:text-base flex items-center gap-2.5 shadow-lg transition-all hover:scale-[1.02] active:scale-100 cursor-pointer"
          >
            <Lock className="w-4 h-4 text-[#00261b]" />
            <span>ورود به بخش مدیریت</span>
          </button>
        </div>
      </section>

      {/* Announcement Detail Modal */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedAnnouncement.imageUrl && (
              <img
                src={selectedAnnouncement.imageUrl}
                alt={selectedAnnouncement.title}
                className="w-full h-48 object-cover rounded-xl mb-5"
              />
            )}
            <div className="text-xs text-[#717974] mb-2">{selectedAnnouncement.date}</div>
            <h3 className="text-xl font-bold text-[#00261b] mb-4">{selectedAnnouncement.title}</h3>
            <p className="text-[#414944] leading-relaxed text-sm mb-6">
              {selectedAnnouncement.content || selectedAnnouncement.excerpt}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="px-5 py-2 bg-[#0b3d2e] text-white rounded-xl text-sm font-medium hover:bg-[#00261b]"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
