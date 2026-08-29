import React, { useState, useEffect } from 'react';
import { Search, User, Menu, X, Shield, BookOpen, Mic, Home, Film, Sparkles, Bell } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenSearch: () => void;
  onOpenAbout: () => void;
  onOpenAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  onOpenAbout,
  onOpenAdminLogin,
  isAdminAuthenticated
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; tab: ActiveTab; onClick?: () => void }[] = [
    { label: 'صفحه اصلی', tab: 'home' },
    { label: 'سخنرانی‌ها', tab: 'speeches' },
    { label: 'کتابخانه', tab: 'article' },
    { label: 'چندرسانه‌ای', tab: 'multimedia' },
    { label: 'درباره ما', tab: 'about', onClick: onOpenAbout }
  ];

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f9faf7]/90 dark:bg-[#191c1b]/90 backdrop-blur-xl shadow-[0_4px_24px_rgba(11,61,46,0.06)] border-b border-[#c0c8c3]/30 h-16'
          : 'bg-[#f9faf7]/80 backdrop-blur-md border-b border-[#c0c8c3]/20 h-20'
      }`}
    >
      <div className="max-w-[1200px] mx-auto h-full px-5 md:px-12 flex items-center justify-between">
        {/* Brand & Nav */}
        <div className="flex items-center gap-8 md:gap-12">
          <button
            onClick={() => setActiveTab('home')}
            className="text-right group focus:outline-none"
            id="brand-logo-btn"
          >
            <span className="font-bold text-2xl md:text-[26px] tracking-tight text-[#00261b] group-hover:text-[#0b3d2e] transition-colors">
              سلوک بندگی
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeTab === item.tab && item.tab !== 'about';
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    if (item.onClick) {
                      item.onClick();
                    } else {
                      setActiveTab(item.tab);
                    }
                  }}
                  id={`nav-link-${item.tab}`}
                  className={`text-[15px] transition-all duration-200 relative py-1 ${
                    isActive
                      ? 'text-[#00261b] font-bold border-b-2 border-[#00261b] pb-0.5'
                      : 'text-[#414944] hover:text-[#00261b] font-normal hover:opacity-100 opacity-90'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            id="header-search-btn"
            title="جستجو در محتوا (Ctrl+K)"
            className="p-2 rounded-full text-[#414944] hover:text-[#00261b] hover:bg-[#edeeeb] transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Admin Dashboard shortcut */}
          <button
            onClick={() => {
              if (isAdminAuthenticated) {
                setActiveTab('dashboard');
              } else {
                onOpenAdminLogin();
              }
            }}
            id="header-admin-btn"
            title="ورود به داشبورد مدیریت"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeTab === 'dashboard'
                ? 'bg-[#0b3d2e] text-white shadow-sm'
                : 'text-[#00261b] bg-[#edeeeb] hover:bg-[#e2e3e0]'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">مدیریت</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className="md:hidden p-2 text-[#414944] hover:text-[#00261b] rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-[#c0c8c3]/40 px-6 py-5 shadow-lg animate-in slide-in-from-top-2">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  if (item.onClick) {
                    item.onClick();
                  } else {
                    setActiveTab(item.tab);
                  }
                  setMobileMenuOpen(false);
                }}
                className={`text-right py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
                  activeTab === item.tab && item.tab !== 'about'
                    ? 'bg-[#0b3d2e]/10 text-[#00261b] font-bold'
                    : 'text-[#414944] hover:bg-[#f3f4f1]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (isAdminAuthenticated) {
                  setActiveTab('dashboard');
                } else {
                  onOpenAdminLogin();
                }
              }}
              className="text-right py-2.5 px-3 rounded-lg text-base font-medium text-[#0b3d2e] bg-[#a9eecd]/30 flex items-center justify-between"
            >
              <span>داشبورد مدیریت پایگاه</span>
              <Shield className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
