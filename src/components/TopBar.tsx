import React from 'react';
import { Award, BookOpen, Home, Music2, PauseCircle, PlayCircle, Volume2, VolumeX } from 'lucide-react';
import { AppScreen } from '../types';
import { BomMascot } from './BomMascot';

interface TopBarProps {
  screen: AppScreen;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  motionEnabled: boolean;
  certificateCount: number;
  onNavigate: (target: 'home' | 'notebook' | 'certificate') => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onToggleMotion: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  screen,
  sfxEnabled,
  musicEnabled,
  motionEnabled,
  certificateCount,
  onNavigate,
  onToggleSfx,
  onToggleMusic,
  onToggleMotion,
}) => {
  const showNav = screen !== 'welcome';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0f2e7a]/12 no-print shadow-[0_2px_12px_-6px_rgba(15,46,122,0.12)]">
      <div className="h-1.5 w-full rainbow-vivid" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => (showNav ? onNavigate('home') : undefined)}
          className={`flex items-center gap-2.5 text-left min-w-0 shrink-0 ${
            showNav ? 'hover:opacity-90 transition-opacity' : 'cursor-default'
          }`}
        >
          <BomMascot pose="welcome" className="w-9 h-9 sm:w-10 sm:h-10" />
          <div className="min-w-0 leading-tight hidden min-[440px]:block">
            <span className="block text-base sm:text-lg font-bold tracking-tight text-[#0f2e7a] whitespace-nowrap">
              Ôn tập HK1 lớp 6
            </span>
            <span className="block text-[11px] sm:text-xs font-semibold text-[#1d4ed8] whitespace-nowrap truncate">
              Bản quyền: From teachers with love!
            </span>
          </div>
        </button>

        {showNav && (
          <nav className="hidden md:flex items-center gap-6 text-sm font-bold" aria-label="Điều hướng chính">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                screen === 'home' || screen === 'subject-picker' || screen === 'unavailable'
                  ? 'border-[#1640a6] text-[#0f2e7a]'
                  : 'border-transparent text-slate-600 hover:text-[#0f2e7a]'
              }`}
            >
              <Home className="w-4 h-4" />
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notebook')}
              className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                screen === 'notebook'
                  ? 'border-[#1640a6] text-[#0f2e7a]'
                  : 'border-transparent text-slate-600 hover:text-[#0f2e7a]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Sổ tay bí kíp
            </button>
            <button
              type="button"
              onClick={() => onNavigate('certificate')}
              className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                screen === 'certificate'
                  ? 'border-[#1640a6] text-[#0f2e7a]'
                  : 'border-transparent text-slate-600 hover:text-[#0f2e7a]'
              }`}
            >
              <Award className="w-4 h-4" />
              Chứng nhận{certificateCount > 0 ? ` (${certificateCount})` : ''}
            </button>
          </nav>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {showNav && (
            <>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Về màn hình Home"
                className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
                  screen === 'home'
                    ? 'bg-blue-50 border-[#1640a6]/40 text-[#0f2e7a]'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <Home className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('notebook')}
                aria-label="Sổ tay bí kíp"
                className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
                  screen === 'notebook'
                    ? 'bg-blue-50 border-[#1640a6]/40 text-[#0f2e7a]'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <BookOpen className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('certificate')}
                aria-label="Chứng nhận"
                className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
                  screen === 'certificate'
                    ? 'bg-blue-50 border-[#1640a6]/40 text-[#0f2e7a]'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <Award className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            aria-label={musicEnabled ? 'Tắt nhạc nền chill' : 'Bật nhạc nền chill'}
            title={musicEnabled ? 'Tắt nhạc nền chill' : 'Bật nhạc nền chill'}
            className={`btn-bouncy inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 ${
              musicEnabled
                ? 'bg-[#0f2e7a] text-white border-[#0a1f5c]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#1640a6]/40 hover:text-[#0f2e7a]'
            }`}
          >
            <Music2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{musicEnabled ? 'Nhạc: Bật' : 'Nhạc chill'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxEnabled}
            aria-label={sfxEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            title={sfxEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            className={`btn-bouncy inline-flex items-center justify-center w-9 h-9 rounded-xl border shrink-0 ${
              sfxEnabled
                ? 'bg-blue-50 text-[#1640a6] border-[#1640a6]/35'
                : 'bg-white text-slate-400 border-slate-200'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionEnabled}
            aria-label={motionEnabled ? 'Tạm dừng nền động' : 'Bật nền động'}
            title={motionEnabled ? 'Tạm dừng nền động' : 'Bật nền động'}
            className="btn-bouncy hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl border bg-white text-slate-600 border-slate-200 hover:border-[#1640a6]/40 hover:text-[#0f2e7a] shrink-0"
          >
            {motionEnabled ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
