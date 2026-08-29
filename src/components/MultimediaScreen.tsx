import React, { useState } from 'react';
import { Play, Pause, Volume2, Film, Mic, Sparkles, X, ChevronLeft, ChevronRight, VideoOff, Music } from 'lucide-react';
import { MEDIA_ITEMS, IMAGES } from '../data/mockData';
import { MediaItem, Speech } from '../types';

interface MultimediaScreenProps {
  onPlayTrack: (item: MediaItem | Speech) => void;
  currentPlayingId?: string;
  isPlaying?: boolean;
}

export const MultimediaScreen: React.FC<MultimediaScreenProps> = ({
  onPlayTrack,
  currentPlayingId,
  isPlaying
}) => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const featuredVideo = MEDIA_ITEMS.find((m) => m.type === 'video') || (MEDIA_ITEMS.length > 0 ? MEDIA_ITEMS[0] : null);
  const audioTracks = MEDIA_ITEMS.filter((m) => m.type === 'audio');

  return (
    <div className="min-h-screen pt-28 pb-24 max-w-[1200px] mx-auto px-5 md:px-12">
      {/* 1. Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#00261b] mb-4 tracking-tight">
          آوای حقیقت
        </h1>
        <p className="text-sm md:text-base text-[#414944] leading-relaxed">
          گنجینه‌ای از اصوات، مناجات‌ها و درس‌گفتارهای صوتی و تصویری برای تقویت روح و پالایش جان.
        </p>
      </div>

      {MEDIA_ITEMS.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center border border-[#edeeeb] shadow-[0_4px_24px_rgba(11,61,46,0.03)] mb-12">
          <div className="w-16 h-16 rounded-full bg-[#f3f4f1] text-[#0b3d2e] mx-auto flex items-center justify-center mb-4">
            <Music className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#00261b] mb-2">رسانه‌ای بارگذاری نشده است</h3>
          <p className="text-sm text-[#717974] max-w-md mx-auto mb-6 leading-relaxed">
            تمامی فایل‌های چندرسانه‌ای پیش‌فرض پاک شده‌اند. می‌توانید از طریق پیشخوان مدیریت فایل‌های صوتی و ویدیویی جدید را آپلود نمایید.
          </p>
        </div>
      ) : (
        <>
          {/* 2. Featured Video Banner */}
          {featuredVideo && (
            <div className="mb-16">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#edeeeb] group bg-black">
                <div className="h-[340px] sm:h-[440px] md:h-[500px] w-full relative">
                  <img
                    src={featuredVideo.coverImage || IMAGES.videoCover}
                    alt={featuredVideo.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Center Big Play Button */}
                  <button
                    onClick={() => {
                      setVideoModalOpen(true);
                      setIsVideoPlaying(true);
                    }}
                    id="featured-video-play-btn"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 rounded-full play-btn-glass text-white flex items-center justify-center shadow-2xl cursor-pointer"
                    title="پخش تصویری"
                  >
                    <Play className="w-8 h-8 md:w-10 md:h-10 fill-current ml-1" />
                  </button>

                  {/* Bottom Info */}
                  <div className="absolute bottom-6 right-6 left-6 md:bottom-10 md:right-10 md:left-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                    <div>
                      <span className="px-3.5 py-1 bg-[#a9eecd] text-[#00261b] rounded-full text-xs font-bold mb-3 inline-block">
                        درس گفتار تصویری ویژه
                      </span>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-2 leading-tight">
                        {featuredVideo.title}
                      </h2>
                      <p className="text-white/80 text-sm md:text-base">
                        بیانات حضرت {featuredVideo.speaker} • مدت زمان: {featuredVideo.duration}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setVideoModalOpen(true);
                        setIsVideoPlaying(true);
                      }}
                      className="bg-white hover:bg-[#edeeeb] text-[#00261b] px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all"
                    >
                      <Film className="w-4 h-4 text-[#0b3d2e]" />
                      <span>مشاهده کامل</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Horizontal Audio Rail */}
          {audioTracks.length > 0 && (
            <section className="mb-16">
              <div className="flex items-center justify-between mb-8 pb-2 border-b border-[#c0c8c3]/20">
                <div>
                  <h2 className="text-2xl font-bold text-[#00261b] flex items-center gap-2">
                    <Mic className="w-6 h-6 text-[#0b3d2e]" />
                    <span>مناجات و صوت</span>
                  </h2>
                  <p className="text-xs md:text-sm text-[#717974] mt-1">
                    مجموعه الحان دلنشین و شرح فرازهای نیایش
                  </p>
                </div>
              </div>

              {/* Audio Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {audioTracks.map((track) => {
                  const isThisPlaying = currentPlayingId === track.id && isPlaying;
                  return (
                    <div
                      key={track.id}
                      id={`audio-card-${track.id}`}
                      className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(11,61,46,0.04)] border border-[#edeeeb] hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-[#a9eecd]/30 text-[#00261b] rounded-full text-xs font-bold">
                            {track.category || 'صوت'}
                          </span>
                          <span className="text-xs text-[#717974] font-mono">{track.duration}</span>
                        </div>

                        <h3 className="text-lg font-bold text-[#00261b] mb-2">{track.title}</h3>
                        <p className="text-xs text-[#717974] mb-6">{track.speaker}</p>

                        {/* Simulated Waveform */}
                        <div className="flex items-center gap-1 h-8 my-4 px-2 bg-[#f9faf7] rounded-xl">
                          {[35, 60, 20, 80, 45, 90, 30, 75, 50, 95, 40, 85, 30, 65, 45, 70, 25, 60, 40].map(
                            (h, i) => (
                              <div
                                key={i}
                                className={`flex-1 rounded-full transition-all duration-300 ${
                                  isThisPlaying ? 'bg-[#0b3d2e] animate-pulse' : 'bg-[#c0c8c3]'
                                }`}
                                style={{ height: `${h}%` }}
                              />
                            )
                          )}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#edeeeb] flex items-center justify-between">
                        <button
                          onClick={() => onPlayTrack(track)}
                          id={`play-multimedia-${track.id}`}
                          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                            isThisPlaying
                              ? 'bg-[#00261b] text-[#a9eecd]'
                              : 'bg-[#0b3d2e] text-white hover:bg-[#00261b]'
                          }`}
                        >
                          {isThisPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5 fill-current" />
                              <span>در حال پخش</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                              <span>شنیدن فایل صوتی</span>
                            </>
                          )}
                        </button>

                        <span className="text-xs text-[#717974]">{track.date}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}

      {/* Video Modal Player */}
      {videoModalOpen && featuredVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => {
            setVideoModalOpen(false);
            setIsVideoPlaying(false);
          }}
        >
          <div
            className="bg-[#191c1b] text-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <img
                src={featuredVideo.coverImage || IMAGES.videoCover}
                alt={featuredVideo.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <button
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="w-20 h-20 rounded-full bg-[#a9eecd] text-[#00261b] flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                >
                  {isVideoPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                </button>
                <p className="text-sm font-medium text-white/90 bg-black/60 px-4 py-1.5 rounded-full backdrop-blur-md">
                  {isVideoPlaying ? 'در حال پخش ویدیو' : 'توقف موقت'}
                </p>
              </div>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{featuredVideo.title}</h3>
                <p className="text-xs text-[#a9eecd]">{featuredVideo.speaker}</p>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="p-2 text-white/60 hover:text-white rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
