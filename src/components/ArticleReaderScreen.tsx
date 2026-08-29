import React, { useState } from 'react';
import { Bookmark, Share2, ArrowRight, Check, Heart, BookOpen, Inbox } from 'lucide-react';
import { MAIN_ARTICLE, IMAGES } from '../data/mockData';
import { ActiveTab, Article } from '../types';

interface ArticleReaderScreenProps {
  setActiveTab: (tab: ActiveTab) => void;
  onShowToast: (msg: string) => void;
}

export const ArticleReaderScreen: React.FC<ArticleReaderScreenProps> = ({
  setActiveTab,
  onShowToast
}) => {
  const [currentArticle, setCurrentArticle] = useState<Article | null>(MAIN_ARTICLE);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    onShowToast('پیوند مقاله در حافظه کپی شد');
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    onShowToast(!isBookmarked ? 'به نشان‌شده‌ها اضافه شد' : 'از نشان‌شده‌ها حذف شد');
  };

  const handleLike = () => {
    if (!isLiked) {
      setLikesCount(likesCount + 1);
      setIsLiked(true);
      onShowToast('از پسند شما سپاسگزاریم');
    } else {
      setLikesCount(Math.max(0, likesCount - 1));
      setIsLiked(false);
    }
  };

  if (!currentArticle) {
    return (
      <div className="min-h-screen pt-28 pb-24 max-w-[860px] mx-auto px-5 md:px-8">
        <nav className="flex items-center gap-2 text-xs md:text-sm text-[#717974] mb-8">
          <button onClick={() => setActiveTab('home')} className="hover:text-[#00261b]">
            خانه
          </button>
          <span>/</span>
          <span className="text-[#00261b] font-medium">کتابخانه و مقالات</span>
        </nav>

        <div className="bg-white rounded-2xl p-16 text-center border border-[#edeeeb] shadow-[0_4px_24px_rgba(11,61,46,0.03)]">
          <div className="w-16 h-16 rounded-full bg-[#f3f4f1] text-[#0b3d2e] mx-auto flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#00261b] mb-2">مقاله‌ای برای نمایش وجود ندارد</h3>
          <p className="text-sm text-[#717974] max-w-md mx-auto mb-6 leading-relaxed">
            تمامی پست‌ها و مقالات پیش‌فرض پاک شده‌اند. مقالات و نوشتارهای جدید پس از درج در سامانه در این بخش قابل مطالعه خواهند بود.
          </p>
          <button
            onClick={() => setActiveTab('dashboard')}
            className="px-5 py-2.5 bg-[#0b3d2e] text-white text-xs md:text-sm font-medium rounded-xl hover:bg-[#00261b] transition-colors"
          >
            افزودن مقاله در پنل مدیریت
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-24 max-w-[860px] mx-auto px-5 md:px-8">
      {/* 1. Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs md:text-sm text-[#717974] mb-8 overflow-hidden text-ellipsis whitespace-nowrap">
        <button
          onClick={() => setActiveTab('home')}
          className="hover:text-[#00261b] transition-colors"
        >
          خانه
        </button>
        <span>/</span>
        <button
          onClick={() => setActiveTab('article')}
          className="hover:text-[#00261b] transition-colors"
        >
          مقالات
        </button>
        <span>/</span>
        <span className="text-[#00261b] font-medium truncate">{currentArticle.title}</span>
      </nav>

      {/* 2. Article Header */}
      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#00261b] mb-6 leading-snug">
          {currentArticle.title}
        </h1>

        {/* Author info & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#edeeeb]">
          {/* Author */}
          {currentArticle.author && (
            <div className="flex items-center gap-3">
              <img
                src={currentArticle.author.avatar || IMAGES.authorAvatar}
                alt={currentArticle.author.name}
                className="w-11 h-11 rounded-full object-cover border border-[#c0c8c3]/40"
              />
              <div>
                <p className="text-sm font-bold text-[#00261b]">{currentArticle.author.name}</p>
                <p className="text-xs text-[#717974]">{currentArticle.author.date}</p>
              </div>
            </div>
          )}

          {/* Buttons: Bookmark & Share & Like */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isLiked
                  ? 'bg-rose-50 text-rose-600 border border-rose-200'
                  : 'bg-[#f3f4f1] text-[#414944] hover:bg-[#e7e8e6]'
              }`}
              title="پسندیدن مقاله"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-600' : ''}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={handleBookmark}
              id="article-bookmark-btn"
              className={`p-2 rounded-full transition-colors ${
                isBookmarked
                  ? 'bg-[#a9eecd] text-[#00261b]'
                  : 'bg-[#f3f4f1] text-[#414944] hover:bg-[#e7e8e6]'
              }`}
              title={isBookmarked ? 'نشان شده' : 'نشان کردن'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              id="article-share-btn"
              className="p-2 rounded-full bg-[#f3f4f1] text-[#414944] hover:bg-[#e7e8e6] transition-colors"
              title="اشتراک‌گذاری"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 3. Hero Image */}
      {currentArticle.heroImage && (
        <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden mb-10 shadow-lg border border-[#edeeeb]">
          <img
            src={currentArticle.heroImage}
            alt={currentArticle.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* 4. Article Body Content */}
      <article className="prose prose-lg max-w-none text-[#191c1b] leading-[2.3] text-base md:text-lg mb-12">
        {currentArticle.content.map((para, index) => (
          <p key={index} className="text-[#414944] mb-6">
            {para}
          </p>
        ))}

        {currentArticle.quote && (
          <blockquote className="my-8 pr-6 border-r-4 border-[#0b3d2e] bg-[#f3f4f1]/70 p-6 rounded-l-2xl text-[#00261b] font-medium text-lg md:text-xl leading-relaxed italic shadow-sm">
            {currentArticle.quote}
          </blockquote>
        )}
      </article>

      {/* 5. Tag Pills */}
      {currentArticle.tags && currentArticle.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-6 pb-12 border-b border-[#edeeeb]">
          <span className="text-xs font-bold text-[#717974] ml-2">برچسب‌ها:</span>
          {currentArticle.tags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1 rounded-full bg-[#f3f4f1] text-xs font-medium text-[#00261b] hover:bg-[#a9eecd]/40 cursor-pointer transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* 6. Related Articles */}
      {currentArticle.relatedArticles && currentArticle.relatedArticles.length > 0 && (
        <section className="mt-12">
          <h3 className="text-xl md:text-2xl font-bold text-[#00261b] mb-6">مطالب مرتبط</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {currentArticle.relatedArticles.map((rel) => (
              <div
                key={rel.id}
                className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(11,61,46,0.04)] border border-[#edeeeb] group cursor-pointer hover:shadow-lg transition-all"
              >
                {rel.imageUrl && (
                  <div className="h-44 overflow-hidden">
                    <img
                      src={rel.imageUrl}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h4 className="font-bold text-[#00261b] group-hover:text-[#0b3d2e] transition-colors mb-2 text-base">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#717974] line-clamp-2 leading-relaxed">
                    {rel.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
