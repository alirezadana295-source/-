import React from 'react';
import { IMAGES } from '../data/mockData';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAbout: () => void;
  onOpenAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onOpenAbout,
  onOpenAdminLogin,
  isAdminAuthenticated
}) => {
  return (
    <footer className="bg-[#00261b] text-white w-full border-t border-[#0b3d2e] mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">سلوک بندگی</h2>
            <p className="text-white/80 text-sm md:text-[15px] leading-relaxed max-w-sm">
              پایگاه رسمی حفظ و نشر آثار، دروس و بیانات اخلاقی و عرفانی آیت الله معصومی. مرجعی برای تعمیق معارف توحیدی و سلوک الی الله.
            </p>
            {/* Rubika channel banner */}
            <div className="mt-3">
              <a
                href="https://rubika.ir"
                target="_blank"
                rel="noreferrer"
                className="inline-block group"
                title="کانال رسمی سلوک بندگی در پیام‌رسان روبیکا"
              >
                <div className="bg-white/10 hover:bg-white/15 px-4 py-2 rounded-lg border border-white/20 flex items-center gap-3 transition-colors">
                  <span className="text-xs text-white/90 font-medium">عضویت در کانال روبیکا:</span>
                  <span className="text-xs text-[#a9eecd] font-mono dir-ltr font-bold">@soloukebandegi_ir</span>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-base font-bold text-white mb-5 pb-1 border-b border-white/10 inline-block">دسترسی سریع</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <button
                  onClick={onOpenAbout}
                  className="text-white/70 hover:text-white hover:translate-x-[-3px] text-sm transition-all inline-block"
                >
                  درباره استاد
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('speeches')}
                  className="text-white/70 hover:text-white hover:translate-x-[-3px] text-sm transition-all inline-block"
                >
                  آرشیو بیانات و سخنرانی‌ها
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('article')}
                  className="text-white/70 hover:text-white hover:translate-x-[-3px] text-sm transition-all inline-block"
                >
                  کتابخانه و مقالات
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('multimedia')}
                  className="text-white/70 hover:text-white hover:translate-x-[-3px] text-sm transition-all inline-block"
                >
                  صوت و چندرسانه‌ای
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Policy Links */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white mb-5 pb-1 border-b border-white/10 inline-block">راهنما و تماس</h3>
              <ul className="flex flex-col gap-3">
                <li>
                  <button
                    onClick={onOpenAbout}
                    className="text-white/70 hover:text-white hover:translate-x-[-3px] text-sm transition-all inline-block"
                  >
                    ارتباط با دفتر حفظ و نشر
                  </button>
                </li>
                <li>
                  <span className="text-white/60 text-xs block">
                    سامانه پاسخگویی به سوالات معرفتی و دریافت برنامه سلوک
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <p className="text-xs text-white/50">
                تمامی حقوق برای رسانه سلوک بندگی محفوظ است © ۱۴۰۲
              </p>
              <button
                onClick={() => {
                  if (isAdminAuthenticated) {
                    setActiveTab('dashboard');
                  } else {
                    onOpenAdminLogin();
                  }
                }}
                id="footer-admin-link"
                className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                ورود به بخش مدیریت
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
