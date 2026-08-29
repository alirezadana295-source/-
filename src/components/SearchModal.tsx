import React, { useState, useMemo } from 'react';
import { Search, X, Mic, BookOpen, Bell, ArrowLeft } from 'lucide-react';
import { INITIAL_SPEECHES, MAIN_ARTICLE, INITIAL_ANNOUNCEMENTS } from '../data/mockData';
import { ActiveTab, Speech, Article, Announcement } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSpeech: (speech: Speech) => void;
  onSelectArticle: (article: Article) => void;
  onSelectAnnouncement: (announcement: Announcement) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectSpeech,
  onSelectArticle,
  onSelectAnnouncement,
  setActiveTab
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return { speeches: [], articles: [], announcements: [] };

    const term = searchTerm.toLowerCase();

    const speeches = INITIAL_SPEECHES.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.excerpt.toLowerCase().includes(term) ||
        s.category.toLowerCase().includes(term)
    );

    const articles = (MAIN_ARTICLE ? [MAIN_ARTICLE] : []).filter(
      (a) =>
        a.title.toLowerCase().includes(term) ||
        a.excerpt.toLowerCase().includes(term) ||
        a.tags.some((t) => t.toLowerCase().includes(term))
    );

    const announcements = INITIAL_ANNOUNCEMENTS.filter(
      (an) =>
        an.title.toLowerCase().includes(term) ||
        an.excerpt.toLowerCase().includes(term)
    );

    return { speeches, articles, announcements };
  }, [searchTerm]);

  if (!isOpen) return null;

  const totalResults =
    searchResults.speeches.length +
    searchResults.articles.length +
    searchResults.announcements.length;

  return (
    <div
      id="search-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 md:p-20 animate-in fade-in"
      onClick={onClose}
    >
      <div
        id="search-modal-card"
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden border border-[#c0c8c3]/30 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Box */}
        <div className="p-4 border-b border-[#edeeeb] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#00261b] shrink-0" />
          <input
            type="text"
            placeholder="جستجو در تمام دروس، مقالات، بیانات و اطلاعیه‌ها..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
            className="w-full bg-transparent border-none text-base md:text-lg text-[#191c1b] placeholder:text-[#717974] focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs bg-[#f3f4f1] text-[#414944] hover:bg-[#e2e3e0] px-2.5 py-1 rounded-md font-mono"
          >
            ESC
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!searchTerm.trim() ? (
            <div className="text-center py-10">
              <p className="text-sm text-[#717974] mb-3">موضوعات پیشنهادی برای جستجو:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['سلوک عملی', 'مراقبه', 'حقیقت بندگی', 'دعای مکارم الاخلاق', 'سکوت و خلوت', 'مدارا'].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchTerm(tag)}
                      className="px-3 py-1 rounded-full bg-[#f3f4f1] text-xs text-[#00261b] hover:bg-[#a9eecd]/40 transition-colors"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12 text-[#717974]">
              نتیجه‌ای برای «{searchTerm}» یافت نشد.
            </div>
          ) : (
            <>
              {/* Speeches results */}
              {searchResults.speeches.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#717974] px-2 mb-2 flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5" /> سخنرانی‌ها و دروس ({searchResults.speeches.length})
                  </h4>
                  <div className="space-y-1">
                    {searchResults.speeches.map((sp) => (
                      <button
                        key={sp.id}
                        onClick={() => {
                          onSelectSpeech(sp);
                          setActiveTab('speeches');
                          onClose();
                        }}
                        className="w-full text-right p-3 rounded-xl hover:bg-[#f3f4f1] flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#00261b] group-hover:text-[#0b3d2e]">
                            {sp.title}
                          </p>
                          <p className="text-xs text-[#717974] line-clamp-1 mt-0.5">{sp.excerpt}</p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-gray-400 group-hover:text-[#00261b] transition-transform group-hover:-translate-x-1 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Articles results */}
              {searchResults.articles.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#717974] px-2 mb-2 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> کتابخانه و مقالات ({searchResults.articles.length})
                  </h4>
                  <div className="space-y-1">
                    {searchResults.articles.map((art) => (
                      <button
                        key={art.id}
                        onClick={() => {
                          onSelectArticle(art);
                          setActiveTab('article');
                          onClose();
                        }}
                        className="w-full text-right p-3 rounded-xl hover:bg-[#f3f4f1] flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#00261b] group-hover:text-[#0b3d2e]">
                            {art.title}
                          </p>
                          <p className="text-xs text-[#717974] line-clamp-1 mt-0.5">{art.excerpt}</p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-gray-400 group-hover:text-[#00261b] transition-transform group-hover:-translate-x-1 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Announcements results */}
              {searchResults.announcements.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-[#717974] px-2 mb-2 flex items-center gap-1">
                    <Bell className="w-3.5 h-3.5" /> اطلاعیه‌ها ({searchResults.announcements.length})
                  </h4>
                  <div className="space-y-1">
                    {searchResults.announcements.map((anc) => (
                      <button
                        key={anc.id}
                        onClick={() => {
                          onSelectAnnouncement(anc);
                          setActiveTab('home');
                          onClose();
                        }}
                        className="w-full text-right p-3 rounded-xl hover:bg-[#f3f4f1] flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#00261b] group-hover:text-[#0b3d2e]">
                            {anc.title}
                          </p>
                          <span className="text-[11px] text-[#717974]">{anc.date}</span>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-gray-400 group-hover:text-[#00261b] transition-transform group-hover:-translate-x-1 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
