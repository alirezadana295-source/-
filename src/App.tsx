import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { SpeechesArchiveScreen } from './components/SpeechesArchiveScreen';
import { ArticleReaderScreen } from './components/ArticleReaderScreen';
import { MultimediaScreen } from './components/MultimediaScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { SearchModal } from './components/SearchModal';
import { AboutModal } from './components/AboutModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { ActiveTab, Speech, Article, Announcement, MediaItem, ToastMessage } from './types';
import { INITIAL_SPEECHES, MAIN_ARTICLE } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedSpeech, setSelectedSpeech] = useState<Speech | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [adminLoginModalOpen, setAdminLoginModalOpen] = useState(false);

  // Admin authentication state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('solouk_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  // Audio player state
  const [currentTrack, setCurrentTrack] = useState<Speech | MediaItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    try {
      sessionStorage.setItem('solouk_admin_auth', 'true');
    } catch (e) {
      console.error(e);
    }
    setAdminLoginModalOpen(false);
    setActiveTab('dashboard');
    showToast('ورود با موفقیت انجام شد. خوش آمدید مدیر گرامی');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem('solouk_admin_auth');
    } catch (e) {
      console.error(e);
    }
    setActiveTab('home');
    showToast('از حساب مدیریت خارج شدید', 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard shortcut: Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePlaySpeech = (speech: Speech) => {
    setCurrentTrack(speech);
    setIsPlaying(true);
    showToast(`پخش «${speech.title}» آغاز شد`);
  };

  const handlePlayTrack = (track: MediaItem | Speech) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      showToast(`پخش «${track.title}» آغاز شد`);
    }
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setCurrentTrack(null);
  };

  return (
    <div className="min-h-screen bg-[#f9faf7] text-[#191c1b] flex flex-col justify-between selection:bg-[#a9eecd] selection:text-[#00261b]">
      {/* 1. Glass Top Navbar */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'dashboard' && !isAdminAuthenticated) {
            setAdminLoginModalOpen(true);
            return;
          }
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenAbout={() => setAboutModalOpen(true)}
        onOpenAdminLogin={() => setAdminLoginModalOpen(true)}
        isAdminAuthenticated={isAdminAuthenticated}
      />

      {/* 2. Main Screen Switcher */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeScreen
            setActiveTab={(tab) => {
              if (tab === 'dashboard' && !isAdminAuthenticated) {
                setAdminLoginModalOpen(true);
                return;
              }
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAbout={() => setAboutModalOpen(true)}
            onPlaySpeech={handlePlaySpeech}
            onSelectSpeech={(sp) => {
              setSelectedSpeech(sp);
              setActiveTab('speeches');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAdminLogin={() => setAdminLoginModalOpen(true)}
          />
        )}

        {activeTab === 'speeches' && (
          <SpeechesArchiveScreen
            onPlaySpeech={handlePlaySpeech}
            selectedSpeech={selectedSpeech}
            setSelectedSpeech={setSelectedSpeech}
          />
        )}

        {activeTab === 'article' && (
          <ArticleReaderScreen
            setActiveTab={(tab) => {
              if (tab === 'dashboard' && !isAdminAuthenticated) {
                setAdminLoginModalOpen(true);
                return;
              }
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'multimedia' && (
          <MultimediaScreen
            onPlayTrack={handlePlayTrack}
            currentPlayingId={currentTrack?.id}
            isPlaying={isPlaying}
          />
        )}

        {activeTab === 'dashboard' && (
          isAdminAuthenticated ? (
            <DashboardScreen
              setActiveTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onShowToast={showToast}
              onLogout={handleAdminLogout}
            />
          ) : (
            <div className="min-h-[70vh] flex items-center justify-center p-6 text-center">
              <div className="bg-white rounded-3xl p-10 max-w-md shadow-xl border border-[#edeeeb]">
                <h3 className="text-xl font-bold text-[#00261b] mb-2">دسترسی به پیشخوان مدیریت محدود است</h3>
                <p className="text-sm text-[#717974] mb-6">برای دسترسی به این بخش، ابتدا باید وارد حساب مدیریت شوید.</p>
                <button
                  onClick={() => setAdminLoginModalOpen(true)}
                  className="px-6 py-3 bg-[#0b3d2e] text-white font-bold text-sm rounded-xl hover:bg-[#00261b] transition-colors"
                >
                  ورود به حساب کاربری مدیریت
                </button>
              </div>
            </div>
          )
        )}
      </main>

      {/* 3. Global Footer */}
      {activeTab !== 'dashboard' && (
        <Footer
          setActiveTab={(tab) => {
            if (tab === 'dashboard' && !isAdminAuthenticated) {
              setAdminLoginModalOpen(true);
              return;
            }
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenAbout={() => setAboutModalOpen(true)}
          onOpenAdminLogin={() => setAdminLoginModalOpen(true)}
          isAdminAuthenticated={isAdminAuthenticated}
        />
      )}

      {/* 4. Interactive Bottom Audio Player */}
      <AudioPlayerBar
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onClose={handleClosePlayer}
      />

      {/* 5. Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectSpeech={(sp) => {
          setSelectedSpeech(sp);
          setActiveTab('speeches');
        }}
        onSelectArticle={() => {
          setActiveTab('article');
        }}
        onSelectAnnouncement={() => {
          setActiveTab('home');
        }}
        setActiveTab={setActiveTab}
      />

      {/* 6. About Modal */}
      <AboutModal isOpen={aboutModalOpen} onClose={() => setAboutModalOpen(false)} />

      {/* 7. Admin Login Modal */}
      <AdminLoginModal
        isOpen={adminLoginModalOpen}
        onClose={() => setAdminLoginModalOpen(false)}
        onSuccess={handleAdminLoginSuccess}
        onShowToast={showToast}
      />

      {/* 8. Toast Alerts */}
      <div className="fixed bottom-20 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-2.5 rounded-xl shadow-lg text-xs md:text-sm font-medium flex items-center gap-2 animate-in slide-in-from-bottom-2 fade-in ${
              toast.type === 'error'
                ? 'bg-rose-700 text-white'
                : toast.type === 'info'
                ? 'bg-[#1e3a5f] text-white'
                : 'bg-[#00261b] text-white'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
