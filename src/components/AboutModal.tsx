import React from 'react';
import { X, Award, BookOpen, Heart, Mail, Phone } from 'lucide-react';
import { IMAGES } from '../data/mockData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl animate-in zoom-in-95 border border-[#edeeeb]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#edeeeb] mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#00261b]">درباره حضرت آیت الله معصومی</h2>
          <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-6">
          <img
            src={IMAGES.ayatollahHero}
            alt="آیت الله معصومی"
            className="w-32 h-32 md:w-36 md:h-36 rounded-2xl object-cover border border-[#c0c8c3]/40 shrink-0 shadow-md"
          />
          <div className="space-y-2 text-center sm:text-right">
            <h3 className="text-xl font-bold text-[#00261b]">استاد فرزانه و سالک الی الله</h3>
            <p className="text-xs text-[#0b3d2e] font-bold">مدرس خارج فقه، اصول و اخلاق عملی</p>
            <p className="text-xs text-[#717974] leading-relaxed">
              بیش از چهار دهه تدریس معارف عالیه اهل بیت علیهم السلام، شرح مصباح الهدایه، منازل السائرین و هدایت تشنگان معرفت در حوزه علمیه.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-[#414944] leading-relaxed mb-6">
          <p>
            پایگاه «سلوک بندگی» مرجع رسمی نشر آثار، دروس و بیانات اخلاقی و عرفانی استاد است که به منظور تسهیل دسترسی پژوهشگران و عموم علاقه‌مندان به معارف ناب توحیدی راه‌اندازی شده است.
          </p>
          <p>
            تمامی محتواهای صوتی، تصویری و متنی پس از پیاده‌سازی و بازبینی دقیق توسط هیئت تحریریه و تایید نهایی دفتر نشر، در این پایگاه قرار می‌گیرد.
          </p>
        </div>

        <div className="bg-[#f9faf7] rounded-2xl p-4 border border-[#edeeeb] space-y-3 mb-6">
          <h4 className="text-xs font-bold text-[#00261b] flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#0b3d2e]" /> ارتباط با دفتر حفظ و نشر آثار
          </h4>
          <p className="text-xs text-[#717974]">
            سامانه پیامکی و ارتباط مستقیم در پیام‌رسان‌ها: <span className="font-mono text-[#00261b] font-bold">۰۹۱۲۳۴۵۶۷۸۹</span>
          </p>
          <p className="text-xs text-[#717974]">
            پست الکترونیک: <span className="font-mono text-[#00261b]">info@soloukebandegi.ir</span>
          </p>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#0b3d2e] text-white rounded-xl text-xs font-bold hover:bg-[#00261b]"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};
