/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ADVENT_DAYS,
  DAY_ARTWORKS,
  DAY_SONGS,
  STORAGE_KEY,
  formatDisplayDate,
  getTimeUntilUnlock,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
  isDayUnlocked,
  isSandboxedPreview,
  isTodayDay,
} from './data/adventData';
import { DayIcon } from './components/DayIcon';
import { DayArtwork } from './components/DayArtwork';

interface ToastState {
  visible: boolean;
  title: string;
  message: string;
  variant: 'lock' | 'success';
}

interface RippleWave {
  id: number;
  left: number;
  top: number;
  size: number;
}

function loadCompletedDays(): Record<number, boolean> {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<number, boolean>;
      }
    }
  } catch {
    // Sandboxed ortamda localStorage kapalıysa bellekte çalış
  }
  return {};
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [completedDays, setCompletedDays] = useState<Record<number, boolean>>(() =>
    loadCompletedDays()
  );
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [hintLevel, setHintLevel] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [inlineYtOpen, setInlineYtOpen] = useState<boolean>(false);
  const [coverLoaded, setCoverLoaded] = useState<boolean>(false);
  const [archiveOpen, setArchiveOpen] = useState<boolean>(false);
  const [shakingDay, setShakingDay] = useState<number | null>(null);
  const [ripples, setRipples] = useState<RippleWave[]>([]);
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    title: 'Henüz Zamanı Gelmedi',
    message: '',
    variant: 'lock',
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const questionCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedDays));
    } catch {
      // Sessizce geç
    }
  }, [completedDays]);

  useEffect(() => {
    const hasModal = activeDay !== null || archiveOpen;
    document.body.style.overflow = hasModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDay, archiveOpen]);

  const playChime = useCallback(
    (type: 'open' | 'hint' | 'locked', nextHintLevel?: number) => {
      if (!soundEnabled) return;
      try {
        if (!audioCtxRef.current) {
          const AudioContextClass =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (!AudioContextClass) return;
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const t = ctx.currentTime;

        if (type === 'open') {
          [523.25, 659.25].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t + i * 0.08);
            gain.gain.setValueAtTime(0.0001, t + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.045, t + i * 0.08 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.08 + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t + i * 0.08);
            osc.stop(t + i * 0.08 + 0.32);
          });
        } else if (type === 'hint') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime((nextHintLevel ?? hintLevel) === 1 ? 740 : 880, t);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.exponentialRampToValueAtTime(0.036, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        } else if (type === 'locked') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(210, t);
          osc.frequency.exponentialRampToValueAtTime(150, t + 0.1);
          gain.gain.setValueAtTime(0.04, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.13);
        }
      } catch {
        // Ses desteği yoksa sessizce geç
      }
    },
    [soundEnabled, hintLevel]
  );

  const showToast = useCallback(
    (title: string, message: string, variant: 'lock' | 'success' = 'lock') => {
      setToast({ visible: true, title, message, variant });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, 3200);
    },
    []
  );

  const copyTextFallback = useCallback(
    (text: string, successTitle: string, successMsg: string) => {
      const tempArea = document.createElement('textarea');
      tempArea.value = text;
      tempArea.style.position = 'fixed';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.select();

      try {
        const ok = document.execCommand('copy');
        if (ok) {
          showToast(successTitle, successMsg, 'success');
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          void navigator.clipboard.writeText(text).then(() => {
            showToast(successTitle, successMsg, 'success');
          });
        }
      } catch {
        showToast('Kopyalama Başarısız', 'Metni kopyalarken bir sorun oluştu.', 'lock');
      } finally {
        document.body.removeChild(tempArea);
      }
    },
    [showToast]
  );

  const closeDayModal = useCallback(() => {
    setInlineYtOpen(false);
    setActiveDay(null);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeDay !== null) {
          closeDayModal();
        } else if (archiveOpen) {
          setArchiveOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeDay, archiveOpen, closeDayModal]);

  const unlockedDays = useMemo(
    () => ADVENT_DAYS.filter((d) => isDayUnlocked(d.day, now)),
    [now]
  );

  const unlockedCount = unlockedDays.length;
  const completedCount = useMemo(
    () => ADVENT_DAYS.filter((d) => Boolean(completedDays[d.day])).length,
    [completedDays]
  );
  const progressPct = unlockedCount === 0 ? 0 : Math.max(3.3, (unlockedCount / 30) * 100);

  const openDayModal = (dayNum: number) => {
    setActiveDay(dayNum);
    setHintLevel(0);
    setInlineYtOpen(false);
    setCoverLoaded(false);
    setRipples([]);
    playChime('open');
  };

  const handleDayClick = (dayNum: number) => {
    if (!isDayUnlocked(dayNum, now)) {
      playChime('locked');
      setShakingDay(null);
      window.requestAnimationFrame(() => {
        setShakingDay(dayNum);
      });
      window.setTimeout(() => {
        setShakingDay((curr) => (curr === dayNum ? null : curr));
      }, 450);

      const remaining = getTimeUntilUnlock(dayNum, now);
      const detail = remaining
        ? `${dayNum}. soru ${dayNum} Aralık 2026'da açılacak (${remaining}).`
        : `${dayNum}. soru yalnızca ${dayNum} Aralık 2026'da açılabilir.`;

      showToast(`${dayNum} Aralık Kapısı Kilitli`, detail, 'lock');
      return;
    }

    openDayModal(dayNum);
  };

  const handleQuestionCardTap = (e?: React.MouseEvent<HTMLDivElement>) => {
    if (e && questionCardRef.current && e.clientX !== 0) {
      const rect = questionCardRef.current.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.45;
      const waveId = Date.now() + Math.random();
      const wave: RippleWave = {
        id: waveId,
        left: e.clientX - rect.left - size / 2,
        top: e.clientY - rect.top - size / 2,
        size,
      };
      setRipples((prev) => [...prev, wave]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((w) => w.id !== waveId));
      }, 650);
    }

    const nextLevel = (hintLevel + 1) % 3;
    setHintLevel(nextLevel);
    if (nextLevel > 0) {
      playChime('hint', nextLevel);
    }
  };

  const activeItem =
    activeDay !== null ? ADVENT_DAYS.find((d) => d.day === activeDay) ?? null : null;
  const activeSong = activeDay !== null ? DAY_SONGS[activeDay] ?? null : null;
  const activeArtwork = activeDay !== null ? DAY_ARTWORKS[activeDay] ?? null : null;
  const isActiveDone = activeDay !== null ? Boolean(completedDays[activeDay]) : false;

  const copyCurrentPrompt = () => {
    if (!activeItem) return;
    const songLine = activeSong
      ? `\n♪ Günün Şarkısı: ${activeSong.artist} — ${activeSong.track}`
      : '';
    const text = `${activeItem.day} Aralık 2026 — ${activeItem.title}${songLine}\n\n${activeItem.question}\n\n• İlham 1: ${activeItem.hints[0]}\n• İlham 2: ${activeItem.hints[1]}`;
    copyTextFallback(text, 'Soru Kopyalandı', 'Not uygulamana veya defterine yapıştırabilirsin.');
  };

  const copyAllUnlockedPrompts = () => {
    if (unlockedDays.length === 0) {
      showToast('Henüz Açık Soru Yok', 'Kopyalanabilecek açık bir gün henüz bulunmuyor.', 'lock');
      return;
    }

    const fullText = [
      'ADVENT CALENDAR 2026 — AÇILAN SORULAR',
      '=====================================',
      '',
      ...unlockedDays.map((item) => {
        const song = DAY_SONGS[item.day];
        return `${item.day} Aralık 2026 — ${item.title} (♪ ${song.artist} — ${song.track})\n${item.question}\n• İlham 1: ${item.hints[0]}\n• İlham 2: ${item.hints[1]}\n`;
      }),
    ].join('\n');

    copyTextFallback(
      fullText,
      'Sorular Kopyalandı',
      `${unlockedDays.length} açık günün sorusu panoya kopyalandı.`
    );
  };

  const toggleDoneForActiveDay = () => {
    if (activeDay === null) return;
    setCompletedDays((prev) => {
      const next = { ...prev };
      if (next[activeDay]) {
        delete next[activeDay];
        showToast('İşaret Kaldırıldı', `${activeDay}. gün tamamlanmadı olarak güncellendi.`, 'lock');
      } else {
        next[activeDay] = true;
        playChime('open');
        showToast('Harika!', `${activeDay} Aralık defterine yazıldı olarak işaretlendi.`, 'success');
      }
      return next;
    });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-between selection:bg-blush/30 selection:text-ink pb-[env(safe-area-inset-bottom)]">
      {/* Üst Çubuk: Tarih, Sorular Listesi ve Ses Efekti */}
      <header className="w-full max-w-2xl px-3.5 sm:px-4 pt-4 sm:pt-5 pb-2 flex items-center justify-between gap-2 no-print">
        <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-inkMuted bg-white/80 backdrop-blur-sm border border-blush/25 px-2.5 sm:px-3 py-1.5 rounded-full shadow-sm whitespace-nowrap shrink-0">
          <span className="w-2 h-2 rounded-full bg-coral inline-block shrink-0" />
          <span>{formatDisplayDate(now)}</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Açılan Sorular Listesi Butonu */}
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-ink bg-white/90 hover:bg-white border border-blush/30 px-2.5 sm:px-3 py-2 rounded-full shadow-sm transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Açılan Soruları Görüntüle"
          >
            <svg
              className="w-3.5 h-3.5 text-coral"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <span>Sorular</span>
            <span className="ml-0.5 px-1.5 py-0.5 text-[10px] rounded-full bg-blushSoft text-coral font-semibold">
              {completedCount}/30
            </span>
          </button>

          {/* Dokunma Sesi Aç/Kapa */}
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) {
                // Play gentle confirmation chime right after enabling
                setTimeout(() => playChime('hint', 1), 0);
              }
            }}
            className="p-2 rounded-full bg-white/90 hover:bg-white border border-blush/30 text-inkMuted hover:text-coral shadow-sm transition active:scale-95 cursor-pointer"
            title="Dokunma sesini aç / kapat"
            aria-label="Dokunma sesini aç veya kapat"
          >
            {soundEnabled ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M11 5L6 9H3v6h3l5 4V5z"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Ana Takvim Sayfası */}
      <main className="w-full max-w-xl px-4 py-4 sm:py-6 flex-1 flex flex-col items-center no-print">
        {/* Kâğıt Çerçeve */}
        <section className="w-full bg-white/85 backdrop-blur-md rounded-[28px] shadow-[0_20px_60px_-20px_rgba(180,68,78,0.16)] border border-white p-5 sm:p-8 relative overflow-hidden">
          {/* Üst Başlık ve Elmas Süslemeleri */}
          <div className="flex items-start justify-center relative mb-6 sm:mb-7">
            <div
              className="absolute left-1 sm:left-4 top-2 flex items-center gap-1.5 select-none"
              aria-hidden="true"
            >
              <span className="w-2.5 h-2.5 bg-blush rotate-45 inline-block rounded-[1px]" />
              <span className="w-4 h-4 bg-coral rotate-45 inline-block rounded-[2px] -mt-3" />
              <span className="w-2 h-2 bg-blush/70 rotate-45 inline-block rounded-[1px] mt-3" />
            </div>

            <div className="text-center select-none">
              <p className="font-serif text-2xl sm:text-3xl leading-tight tracking-wide text-coral font-semibold">
                Advent
              </p>
              <p className="font-serif italic text-xl sm:text-2xl leading-tight tracking-wide text-blush -mt-0.5">
                Calendar
              </p>
              <p className="font-serif text-2xl sm:text-[28px] leading-tight tracking-[0.18em] text-coral/90 font-semibold mt-0.5">
                2026
              </p>
              <p className="text-[11px] sm:text-xs text-inkMuted mt-2 font-normal tracking-wide">
                Her gün tek bir kapı, bir şarkı ve kendine dürüst bir durak.
              </p>
            </div>

            <div
              className="absolute right-2 sm:right-5 top-4 flex items-center gap-1 select-none opacity-75"
              aria-hidden="true"
            >
              <span className="w-2 h-2 bg-coral/70 rotate-45 inline-block rounded-[1px]" />
              <span className="w-3 h-3 bg-blush rotate-45 inline-block rounded-[1px] mt-3" />
            </div>
          </div>

          {/* Durum Göstergesi */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-inkMuted mb-5">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-coral" /> Açık
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Deftere Yazıldı
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blush/45 border border-coral/30" /> Kilitli
            </span>
          </div>

          {/* 30 Günlük Pul Izgarası */}
          <div
            className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full"
            role="grid"
            aria-label="30 Günlük Advent Takvimi"
          >
            {ADVENT_DAYS.map((item, index) => {
              const unlocked = isDayUnlocked(item.day, now);
              const isToday = isTodayDay(item.day, now);
              const isDone = Boolean(completedDays[item.day]);
              const isCoral = index % 2 === 0;
              const baseBg = isCoral ? 'bg-coral' : 'bg-blush';

              const stateClasses = unlocked
                ? `unlocked ${baseBg} text-white shadow-sm cursor-pointer ${
                    isToday ? 'today-pulse ring-2 ring-offset-2 ring-coral/70' : ''
                  }`
                : `${baseBg} text-white/85 opacity-55 hover:opacity-70 cursor-not-allowed`;

              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => handleDayClick(item.day)}
                  aria-label={`${item.day} Aralık - ${unlocked ? item.title : 'Kilitli'}`}
                  className={`stamp-card aspect-square rounded-2xl p-2.5 flex flex-col justify-between items-center ${stateClasses} ${
                    shakingDay === item.day ? 'shake-locked' : ''
                  }`}
                >
                  <div className="w-full flex items-start justify-between z-10">
                    <span className="font-serif font-bold text-base sm:text-lg leading-none tracking-tight">
                      {item.day}
                    </span>

                    {isDone ? (
                      <span
                        className="w-4 h-4 rounded-full bg-amber-300 text-ink flex items-center justify-center shadow-sm"
                        title="Deftere yazıldı"
                      >
                        <svg
                          className="w-2.5 h-2.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                    ) : !unlocked ? (
                      <span className="opacity-85" title={`${item.day} Aralık'ta açılacak`}>
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 15v2m-5 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H7a2 2 0 00-2 2v6a2 2 0 002 2zm8-10V7a3 3 0 00-6 0v4h6z"
                          />
                        </svg>
                      </span>
                    ) : isToday ? (
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    ) : null}
                  </div>

                  <div className="flex-1 flex items-center justify-center z-10 my-0.5">
                    <DayIcon
                      day={item.day}
                      className={`w-7 h-7 sm:w-8 sm:h-8 ${unlocked ? 'opacity-95' : 'opacity-65'}`}
                    />
                  </div>

                  <div className="w-full text-center z-10">
                    <span className="block text-[9px] sm:text-[10px] font-medium tracking-wide truncate opacity-90">
                      {isToday ? 'Bugün' : unlocked ? 'Aç' : `${item.day} Ara`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Alt İlerleme ve Elmas Süslemeleri */}
          <div className="mt-6 pt-4 border-t border-blush/20 flex items-center justify-between">
            <div className="flex-1 mr-4">
              <div className="flex items-center justify-between text-[11px] text-inkMuted mb-1.5">
                <span>Aralık Yolculuğu</span>
                <span className="font-medium text-coral">{unlockedCount} / 30 kapı açık</span>
              </div>
              <div className="w-full h-1.5 bg-blushSoft rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-coral to-blush rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
              <span className="w-2 h-2 bg-blush rotate-45 inline-block rounded-[1px]" />
              <span className="w-3.5 h-3.5 bg-coral rotate-45 inline-block rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-blush/80 rotate-45 inline-block rounded-[1px]" />
            </div>
          </div>
        </section>
      </main>

      {/* ÖZEL TOAST MESAJ KUTUSU */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 w-[92%] max-w-sm no-print ${
          toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <div className="bg-ink text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-white/10">
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              toast.variant === 'success'
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-coral/25 text-blush'
            }`}
          >
            {toast.variant === 'success' ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            )}
          </div>
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-white">{toast.title}</p>
            <p className="text-white/75 mt-0.5">{toast.message}</p>
          </div>
        </div>
      </div>

      {/* GÜN SORUSU MODALI */}
      {activeItem && activeSong && (
        <div
          className="fixed top-0 left-0 right-0 h-[100dvh] z-40 flex items-center justify-center pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] px-2.5 sm:p-5 bg-ink/45 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDayModal();
          }}
        >
          <div className="w-full max-w-xl max-h-full sm:max-h-[90dvh] bg-paper rounded-[24px] sm:rounded-[28px] shadow-2xl border border-white flex flex-col overflow-hidden animate-unfold">
            {/* Modal Üst Çubuk */}
            <div className="shrink-0 px-4 sm:px-7 pt-4 sm:pt-5 pb-3 sm:pb-3.5 bg-white/80 border-b border-blush/20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl ${
                    activeItem.day % 2 === 1 ? 'bg-coral' : 'bg-blush'
                  } text-white flex items-center justify-center shrink-0 shadow-sm font-serif font-semibold text-base`}
                >
                  {activeItem.day}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-coral font-semibold truncate">
                    {activeItem.chapter}
                  </p>
                  <h2
                    id="modalTitle"
                    className="font-serif text-lg sm:text-xl font-semibold text-ink truncate"
                  >
                    {activeItem.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDayModal}
                className="p-2.5 rounded-full bg-paperWarm/80 hover:bg-blushSoft text-inkMuted hover:text-coral transition active:scale-95 shrink-0 cursor-pointer"
                aria-label="Kapat"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Modal Kaydırılabilir İçerik */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 py-4 sm:py-5 space-y-3.5 sm:space-y-4">
              {/* TEMATİK İLLÜSTRASYON KARTI (Seçili özel günler için) */}
              {activeArtwork && (
                <DayArtwork type={activeArtwork.type} caption={activeArtwork.caption} />
              )}

              {/* GÜNÜN ŞARKISI · SADE YOUTUBE KARTI */}
              <div className="rounded-2xl bg-white border border-blush/30 shadow-sm overflow-hidden hint-enter">
                <div className="p-3.5 sm:p-4 flex items-center gap-3.5">
                  {/* YouTube Kapak & Kart İçi Oynat Butonu */}
                  <button
                    type="button"
                    onClick={() => setInlineYtOpen((prev) => !prev)}
                    aria-label="Şarkıyı kartın içinde oynat veya kapat"
                    className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl overflow-hidden bg-gradient-to-br from-coral to-blush shrink-0 group shadow-sm focus:outline-none focus:ring-2 focus:ring-coral/50 active:scale-95 transition cursor-pointer"
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-white/35">
                      <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </span>

                    <img
                      src={`https://i.ytimg.com/vi/${activeSong.ytId}/hqdefault.jpg`}
                      alt={`${activeSong.artist} — ${activeSong.track} kapağı`}
                      referrerPolicy="no-referrer"
                      onLoad={() => setCoverLoaded(true)}
                      onError={() => setCoverLoaded(false)}
                      className={`absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-105 ${
                        coverLoaded ? '' : 'hidden'
                      }`}
                    />

                    <span className="absolute inset-0 bg-ink/30 group-hover:bg-ink/20 transition flex items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-coral/95 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition">
                        {inlineYtOpen ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4 ml-0.5"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5.14v14l11-7-11-7z" />
                          </svg>
                        )}
                      </span>
                    </span>
                  </button>

                  {/* Şarkı Bilgisi & Aksiyon Butonları */}
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-coral truncate">
                      {activeSong.mood}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-ink truncate mt-0.5">
                      {activeSong.artist} — {activeSong.track}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setInlineYtOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-coral text-white hover:bg-coralDeep shadow-sm transition active:scale-95 cursor-pointer"
                      >
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                        <span>{inlineYtOpen ? 'Oynatıcıyı Kapat' : 'Burada Çal'}</span>
                      </button>

                      <a
                        href={getYouTubeWatchUrl(activeSong.ytId)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-blushSoft text-coral hover:bg-blush/25 transition"
                        title="Şarkıyı doğrudan YouTube'da aç"
                      >
                        <span>YouTube</span>
                        <svg
                          className="w-2.5 h-2.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          copyTextFallback(
                            `https://youtu.be/${activeSong.ytId}`,
                            'YouTube Linki Kopyalandı',
                            `${activeSong.artist} — ${activeSong.track} bağlantısı panoya kopyalandı.`
                          )
                        }
                        className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-full bg-paperWarm hover:bg-blushSoft text-inkMuted hover:text-coral transition cursor-pointer"
                        title="YouTube linkini kopyala"
                      >
                        Link
                      </button>
                    </div>
                  </div>
                </div>

                {/* Kart İçi Açılır YouTube Oynatıcı (Tam Şarkı) */}
                {inlineYtOpen && (
                  <div className="border-t border-blush/20 bg-black">
                    <div className="relative w-full aspect-video bg-black">
                      <iframe
                        className="w-full h-full border-0"
                        src={getYouTubeEmbedUrl(activeSong.ytId)}
                        title="Günün Şarkısı · YouTube Oynatıcı"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                    {isSandboxedPreview() && (
                      <div className="px-3.5 py-2 bg-ink text-white/80 text-[10px] leading-relaxed flex items-center justify-between gap-2">
                        <span>
                          Önizleme ortamı YouTube gömmeyi kısıtlarsa yayınladığın sitede tam
                          açılır; şimdi YouTube&apos;da açabilirsin.
                        </span>
                        <a
                          href={getYouTubeWatchUrl(activeSong.ytId)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-blush font-semibold underline"
                        >
                          Aç
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* Söz ve Soru Bağı Şeridi */}
                <div className="px-4 py-2.5 bg-blushSoft/55 border-t border-blush/20 flex items-start gap-2">
                  <svg
                    className="w-3.5 h-3.5 text-coral shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
                    />
                  </svg>
                  <p className="text-[11px] leading-relaxed text-ink/85 italic">
                    {activeSong.lyricTie}
                  </p>
                </div>
              </div>

              {/* ETKİLEŞİMLİ SORU KARTI (Dokununca 1. İlham, Tekrar Dokununca 2. İlham) */}
              <div
                ref={questionCardRef}
                role="button"
                tabIndex={0}
                onClick={handleQuestionCardTap}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleQuestionCardTap();
                  }
                }}
                aria-label="İlham ipuçlarını açmak için soruya dokun"
                className={`relative overflow-hidden bg-white rounded-2xl p-5 sm:p-6 border-2 border-coral/25 cursor-pointer select-none transition-all duration-300 hover:border-coral/55 active:scale-[0.99] ${
                  hintLevel < 2 ? 'question-invite-glow' : ''
                }`}
              >
                {ripples.map((w) => (
                  <span
                    key={w.id}
                    className="click-wave"
                    style={{
                      width: `${w.size}px`,
                      height: `${w.size}px`,
                      left: `${w.left}px`,
                      top: `${w.top}px`,
                    }}
                  />
                ))}

                {/* Üst Etiket ve Tarih */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-medium text-blush bg-blushSoft/80 px-2.5 py-0.5 rounded-full">
                    {activeItem.day} Aralık 2026
                  </span>

                  {/* İlham İlerleme Noktaları */}
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className={`rounded-full transition-all duration-300 ${
                        hintLevel >= 1
                          ? 'w-2.5 h-2.5 bg-coral scale-110'
                          : 'w-2 h-2 bg-blush/35'
                      }`}
                    />
                    <span
                      className={`rounded-full transition-all duration-300 ${
                        hintLevel >= 2
                          ? 'w-2.5 h-2.5 bg-blush scale-110'
                          : hintLevel === 1
                            ? 'w-2 h-2 bg-blush/40'
                            : 'w-2 h-2 bg-blush/35'
                      }`}
                    />
                  </div>
                </div>

                {/* Ana Soru Metni */}
                <p className="font-serif text-[17px] sm:text-[19px] leading-relaxed text-ink font-medium">
                  {activeItem.question}
                </p>

                {/* Soruya Tıklamaya Yönlendiren Animasyonlu İpucu Alanı */}
                <div className="mt-4 pt-3 border-t border-blush/20 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-7 h-7 flex items-center justify-center shrink-0">
                      {hintLevel < 2 && (
                        <span className="absolute inset-0 rounded-full border-2 border-coral/50 tap-ripple-ring" />
                      )}
                      <span className="relative w-6 h-6 rounded-full bg-blushSoft text-coral flex items-center justify-center tap-pointer-bob">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 11.25V6a2 2 0 10-4 0v7.5m0 0l-1.92-1.92a1.75 1.75 0 00-2.48 2.48l4.15 4.44A4 4 0 0013.66 20H16a4 4 0 004-4v-3.25a1.75 1.75 0 00-3.5 0V11m-1.5.25V9.5a1.75 1.75 0 113.5 0v1.75"
                          />
                        </svg>
                      </span>
                    </div>

                    <span
                      className={`text-xs font-medium ${
                        hintLevel === 2 ? 'text-inkMuted' : 'text-coral'
                      }`}
                    >
                      {hintLevel === 0
                        ? 'İlham için soruya dokun'
                        : hintLevel === 1
                          ? '2. ilham için soruya tekrar dokun'
                          : 'Tüm ilhamlar açık · Gizlemek için dokun'}
                    </span>
                  </div>

                  <span className="text-[11px] font-medium text-inkMuted bg-paperWarm px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 tabular-nums">
                    {hintLevel} / 2
                  </span>
                </div>
              </div>

              {/* KADEMELİ İLHAM KARTLARI */}
              {hintLevel > 0 && (
                <div className="space-y-2.5">
                  {hintLevel >= 1 && (
                    <div className="bg-blushSoft/75 border border-blush/35 rounded-2xl px-4 py-3.5 hint-enter">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-coral text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          1
                        </span>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider font-semibold text-coral mb-0.5">
                            İlk İlham
                          </p>
                          <p className="text-xs sm:text-[13px] leading-relaxed text-ink/90">
                            {activeItem.hints[0]}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {hintLevel >= 2 && (
                    <div className="bg-white border border-coral/25 rounded-2xl px-4 py-3.5 shadow-sm hint-enter">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-blush text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          2
                        </span>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider font-semibold text-blush mb-0.5">
                            İkinci İlham
                          </p>
                          <p className="text-xs sm:text-[13px] leading-relaxed text-ink/90">
                            {activeItem.hints[1]}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Defterine Geçiş İçin Sakin Hatırlatma */}
              <p className="text-center text-[11px] text-inkMuted/80 pt-1">
                Defterini aç, şarkı fonda dönerken kendi cümlelerinle bu sorunun peşinden git.
              </p>
            </div>

            {/* Modal Alt Çubuk: Soruyu Kopyala & Defterime Yazdım */}
            <div className="shrink-0 px-4 sm:px-7 py-3 sm:py-4 bg-white/95 border-t border-blush/20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={copyCurrentPrompt}
                className="px-3 sm:px-4 py-2.5 rounded-full bg-paperWarm/90 hover:bg-blushSoft text-inkMuted hover:text-coral text-xs font-medium transition active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                <span>Soruyu Kopyala</span>
              </button>

              <button
                type="button"
                onClick={toggleDoneForActiveDay}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm transition active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActiveDone
                    ? 'bg-amber-400 hover:bg-amber-500 text-ink font-semibold shadow-sm'
                    : 'bg-coral hover:bg-coralDeep text-white font-medium shadow-md shadow-coral/25'
                }`}
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{isActiveDone ? 'Defterime Yazıldı' : 'Defterime Yazdım'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AÇILAN SORULAR LİSTESİ MODALI */}
      {archiveOpen && (
        <div
          className="fixed top-0 left-0 right-0 h-[100dvh] z-40 flex items-center justify-center pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] px-2.5 sm:p-5 bg-ink/45 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="archiveTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setArchiveOpen(false);
          }}
        >
          <div className="w-full max-w-2xl max-h-full sm:max-h-[90dvh] bg-paper rounded-[24px] sm:rounded-[28px] shadow-2xl border border-white flex flex-col overflow-hidden animate-unfold">
            <div className="shrink-0 px-4 sm:px-7 py-4 sm:py-5 bg-white/85 border-b border-blush/20 flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-coral font-semibold">
                  Advent Calendar 2026
                </p>
                <h2 id="archiveTitle" className="font-serif text-xl font-semibold text-ink">
                  Açılan Sorular
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyAllUnlockedPrompts}
                  className="text-xs font-medium text-coral bg-blushSoft hover:bg-blush/25 px-3 py-2 rounded-full transition active:scale-95 flex items-center gap-1.5 cursor-pointer"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Tümünü Kopyala</span>
                </button>

                <button
                  type="button"
                  onClick={() => setArchiveOpen(false)}
                  className="p-2.5 rounded-full bg-paperWarm/80 hover:bg-blushSoft text-inkMuted hover:text-coral transition active:scale-95 cursor-pointer"
                  aria-label="Listeyi Kapat"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 py-4 sm:py-5 space-y-3.5">
              {unlockedDays.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <p className="font-serif text-lg text-ink font-medium">
                    Henüz açılmış bir soru yok
                  </p>
                  <p className="text-xs text-inkMuted mt-1.5 max-w-xs mx-auto leading-relaxed">
                    1 Aralık geldiğinde ilk kapı, ilk soru ve ilk şarkı burada seni bekleyecek.
                  </p>
                </div>
              ) : (
                unlockedDays.map((item) => {
                  const isDone = Boolean(completedDays[item.day]);
                  const song = DAY_SONGS[item.day];
                  return (
                    <article
                      key={item.day}
                      onClick={() => {
                        setArchiveOpen(false);
                        openDayModal(item.day);
                      }}
                      className="bg-white rounded-2xl p-4 sm:p-5 border border-blush/25 shadow-sm hover:border-coral/40 transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg ${
                              item.day % 2 === 1 ? 'bg-coral' : 'bg-blush'
                            } text-white text-xs font-serif font-semibold flex items-center justify-center shrink-0`}
                          >
                            {item.day}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-serif text-sm sm:text-base font-semibold text-ink truncate">
                              {item.title}
                            </h3>
                            <p className="text-[10px] text-inkMuted truncate">
                              {item.day} Aralık 2026 · ♪ {song.artist} — {song.track}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-medium px-2.5 py-1 rounded-full shrink-0 ${
                            isDone ? 'bg-amber-100 text-amber-800' : 'bg-blushSoft text-coral'
                          }`}
                        >
                          {isDone ? 'Yazıldı ✓' : 'Aç'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-ink/85 leading-relaxed">
                        {item.question}
                      </p>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full py-5 text-center text-[11px] text-inkMuted/75 no-print">
        Advent Calendar 2026 · Her gün bir kapı, bir şarkı, bir iz.
      </footer>
    </div>
  );
}
