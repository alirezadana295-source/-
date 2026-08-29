import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ArrowLeft, Play, Disc3, Volume2, BookOpen, X, Filter, Inbox } from 'lucide-react';
import { INITIAL_SPEECHES, IMAGES } from '../data/mockData';
import { Speech } from '../types';

interface SpeechesArchiveScreenProps {
  onPlaySpeech: (speech: Speech) => void;
  selectedSpeech: Speech | null;
  setSelectedSpeech: (speech: Speech | null) => void;
}

export const SpeechesArchiveScreen: React.FC<SpeechesArchiveScreenProps> = ({
  onPlaySpeech,
  selectedSpeech,
  setSelectedSpeech
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('همه موضوعات');
  const [selectedMonth, setSelectedMonth] = useState<string>('همه ماه‌ها');
  const [selectedYear, setSelectedYear] = useState<string>('همه سال‌ها');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeSpeechModal, setActiveSpeechModal] = useState<Speech | null>(null);

  const topics = ['همه موضوعات', 'عرفان', 'اخلاق', 'خانواده', 'نیایش', 'اجتماعی', 'سلوک عملی'];
  const months = ['همه ماه‌ها', 'فروردین', 'اردیبهشت', 'اسفند', 'بهمن', 'دی', 'آذر'];
  const years = ['همه سال‌ها', '۱۴۰۴', '۱۴۰۳', '۱۴۰۲', '۱۴۰۱', '۱۴۰۰'];

  const filteredSpeeches = useMemo(() => {
    return INITIAL_SPEECHES.filter((speech) => {
      const matchSearch =
        !searchTerm.trim() ||
        speech.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        speech.excerpt.toLowerCase().includes(searchTerm.toLowerCase());

      const matchTopic =
        selectedTopic === 'همه موضوعات' || speech.category === selectedTopic;

      const matchMonth =
        selectedMonth === 'همه ماه‌ها' || speech.month === selectedMonth;

      const matchYear =
        selectedYear === 'همه سال‌ها' || speech.year === selectedYear;

      return matchSearch && matchTopic && matchMonth && matchYear;
    });
  }, [searchTerm, selectedTopic, selectedMonth, selectedYear]);

  // Featured speech (if available)
  const featuredSpeech =
    filteredSpeeches.find((s) => s.isFeatured) || (filteredSpeeches.length > 0 ? filteredSpeeches[0] : null);

  // Grid speeches (excluding featured when featured is shown)
  const regularSpeeches = featuredSpeech && !searchTerm && selectedTopic === 'همه موضوعات' && selectedMonth === 'همه ماه‌ها'
    ? filteredSpeeches.filter((s) => s.id !== featuredSpeech.id)
    : filteredSpeeches;

  return (
    <div className="min-h-screen pt-28 pb-24 max-w-[1200px] mx-auto px-5 md:px-12">
      {/* Header Section */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#00261b] mb-4 tracking-tight">
          آرشیو بیانات
        </h1>
        <p className="text-sm md:text-base text-[#414944] leading-relaxed">
          مجموعه‌ای از سخنرانی‌ها، درس‌گفتارها و بیانات ارزشمند در مسیر بندگی و معرفت.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 md:p-5 shadow-[0_4px_24px_rgba(11,61,46,0.04)] border border-[#edeeeb] mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="جستجو در بیانات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#f3f4f1] text-[#191c1b] placeholder:text-[#717974] text-sm px-4 py-2.5 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/30"
          />
          <Search className="w-4 h-4 text-[#717974] absolute right-3.5 top-3" />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          {/* Topics Filter */}
          <div className="relative">
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="appearance-none bg-[#f3f4f1] text-xs md:text-sm font-medium text-[#414944] px-4 py-2.5 pl-8 rounded-xl focus:outline-none cursor-pointer border-none hover:bg-[#e7e8e6]"
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#717974] absolute left-3 top-3.5 pointer-events-none" />
          </div>

          {/* Month Filter */}
          <div className="relative">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="appearance-none bg-[#f3f4f1] text-xs md:text-sm font-medium text-[#414944] px-4 py-2.5 pl-8 rounded-xl focus:outline-none cursor-pointer border-none hover:bg-[#e7e8e6]"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#717974] absolute left-3 top-3.5 pointer-events-none" />
          </div>

          {/* Year Filter */}
          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="appearance-none bg-[#f3f4f1] text-xs md:text-sm font-medium text-[#414944] px-4 py-2.5 pl-8 rounded-xl focus:outline-none cursor-pointer border-none hover:bg-[#e7e8e6]"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#717974] absolute left-3 top-3.5 pointer-events-none" />
          </div>
        </div>
      </div>

      {filteredSpeeches.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center border border-[#edeeeb] shadow-[0_4px_24px_rgba(11,61,46,0.03)] mb-12">
          <div className="w-16 h-16 rounded-full bg-[#f3f4f1] text-[#0b3d2e] mx-auto flex items-center justify-center mb-4">
            <Inbox className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#00261b] mb-2">بیانیه‌ای یافت نشد</h3>
          <p className="text-sm text-[#717974] max-w-md mx-auto leading-relaxed">
            {searchTerm || selectedTopic !== 'همه موضوعات' || selectedMonth !== 'همه ماه‌ها' || selectedYear !== 'همه سال‌ها'
              ? 'موردی مطابق با فیلترهای انتخابی شما یافت نشد. می‌توانید فیلترها را بازنشانی کنید.'
              : 'هنوز بیانات یا درسی در سامانه بارگذاری نشده است.'}
          </p>
          {(searchTerm || selectedTopic !== 'همه موضوعات' || selectedMonth !== 'همه ماه‌ها' || selectedYear !== 'همه سال‌ها') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedTopic('همه موضوعات');
                setSelectedMonth('همه ماه‌ها');
                setSelectedYear('همه سال‌ها');
              }}
              className="mt-6 px-5 py-2.5 bg-[#0b3d2e] text-white text-xs font-bold rounded-xl hover:bg-[#00261b] transition-all"
            >
              پاک کردن فیلترها
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Featured Big Card */}
          {featuredSpeech && !searchTerm && selectedTopic === 'همه موضوعات' && selectedMonth === 'همه ماه‌ها' && (
            <div
              id="archive-featured-speech-card"
              className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(11,61,46,0.04)] border border-[#edeeeb] overflow-hidden mb-12 hover:shadow-[0_12px_40px_rgba(11,61,46,0.08)] transition-all"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Visual */}
                <div className="md:col-span-5 h-[280px] md:h-[380px] overflow-hidden relative">
                  <img
                    src={featuredSpeech.imageUrl || IMAGES.ayatollahHero}
                    alt={featuredSpeech.title}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Content Body */}
                <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-[#a9eecd]/30 text-[#00261b] rounded-full text-xs font-bold">
                        ویژه
                      </span>
                      <span className="text-xs text-[#717974]">{featuredSpeech.category}</span>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-[#00261b] mb-4">
                      {featuredSpeech.title}
                    </h2>

                    {featuredSpeech.quote && (
                      <blockquote className="my-4 pr-4 border-r-4 border-[#0b3d2e] text-[#414944] text-sm md:text-base leading-relaxed italic bg-[#f9faf7]/70 py-2 rounded-l-lg">
                        {featuredSpeech.quote}
                      </blockquote>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-[#edeeeb] mt-4">
                    <button
                      onClick={() => setActiveSpeechModal(featuredSpeech)}
                      className="text-xs md:text-sm font-bold text-[#00261b] hover:text-[#0b3d2e] flex items-center gap-2 group"
                    >
                      <span>ادامه مطلب</span>
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#717974]">{featuredSpeech.date}</span>
                      <button
                        onClick={() => onPlaySpeech(featuredSpeech)}
                        className="p-2 rounded-full bg-[#0b3d2e] text-white hover:bg-[#00261b] transition-all"
                        title="پخش سخنرانی"
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid of Speeches */}
          {regularSpeeches.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {regularSpeeches.map((speech) => (
                <div
                  key={speech.id}
                  id={`speech-card-${speech.id}`}
                  className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_4px_24px_rgba(11,61,46,0.03)] border border-[#edeeeb] flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-4 justify-start">
                      <span className="px-3 py-1 bg-[#f3f4f1] text-[#414944] rounded-full text-xs font-medium">
                        {speech.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#00261b] mb-3 group-hover:text-[#0b3d2e] transition-colors">
                      {speech.title}
                    </h3>

                    <p className="text-sm text-[#414944] leading-relaxed line-clamp-3 mb-6 font-normal">
                      {speech.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#edeeeb]">
                    <button
                      onClick={() => onPlaySpeech(speech)}
                      id={`listen-btn-${speech.id}`}
                      className="text-xs font-medium text-[#414944] hover:text-[#00261b] flex items-center gap-1.5 transition-colors"
                    >
                      <Volume2 className="w-4 h-4 text-[#0b3d2e]" />
                      <span>شنیدن صوت</span>
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#717974]">{speech.date}</span>
                      <button
                        onClick={() => setActiveSpeechModal(speech)}
                        className="text-xs text-[#0b3d2e] font-medium hover:underline"
                      >
                        مطالعه متن
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Speech Full Text Modal */}
      {activeSpeechModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveSpeechModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl animate-in zoom-in-95 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#edeeeb] mb-6">
              <div>
                <span className="px-3 py-1 bg-[#a9eecd]/30 text-[#00261b] rounded-full text-xs font-bold">
                  {activeSpeechModal.category}
                </span>
                <span className="text-xs text-[#717974] mr-3">{activeSpeechModal.date}</span>
              </div>
              <button
                onClick={() => setActiveSpeechModal(null)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-2xl font-bold text-[#00261b] mb-4">{activeSpeechModal.title}</h2>

            {activeSpeechModal.quote && (
              <blockquote className="my-4 p-4 border-r-4 border-[#0b3d2e] bg-[#f9faf7] rounded-l-lg text-sm text-[#414944] italic">
                {activeSpeechModal.quote}
              </blockquote>
            )}

            <div className="text-sm md:text-base text-[#414944] leading-[2.2] space-y-4 my-6">
              <p>{activeSpeechModal.excerpt}</p>
              {activeSpeechModal.content && <p>{activeSpeechModal.content}</p>}
            </div>

            <div className="pt-6 border-t border-[#edeeeb] flex items-center justify-between">
              <button
                onClick={() => {
                  onPlaySpeech(activeSpeechModal);
                  setActiveSpeechModal(null);
                }}
                className="px-5 py-2.5 bg-[#0b3d2e] text-white rounded-xl text-xs md:text-sm font-bold flex items-center gap-2 hover:bg-[#00261b]"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
                <span>پخش فایل صوتی کامل</span>
              </button>

              <button
                onClick={() => setActiveSpeechModal(null)}
                className="px-5 py-2 text-[#717974] hover:text-[#191c1b] text-sm"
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
