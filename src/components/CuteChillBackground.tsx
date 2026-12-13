import React from 'react';

interface CuteChillBackgroundProps {
  musicPlaying: boolean;
}

export const CuteChillBackground: React.FC<CuteChillBackgroundProps> = ({ musicPlaying }) => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none no-print"
      aria-hidden="true"
    >
      <div
        className="animate-aura absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(22, 64, 166, 0.16) 0%, rgba(56, 189, 248, 0.11) 50%, transparent 72%)',
        }}
      />
      <div
        className="animate-aura absolute top-1/4 -right-28 w-[460px] h-[460px] rounded-full blur-3xl"
        style={{
          animationDelay: '-5s',
          background:
            'radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, rgba(37, 99, 235, 0.12) 52%, transparent 72%)',
        }}
      />
      <div
        className="animate-aura absolute -bottom-32 left-1/4 w-[500px] h-[420px] rounded-full blur-3xl"
        style={{
          animationDelay: '-10s',
          background:
            'radial-gradient(circle, rgba(15, 46, 122, 0.13) 0%, rgba(99, 102, 241, 0.1) 52%, transparent 74%)',
        }}
      />

      <svg
        viewBox="0 0 110 60"
        className="animate-float-slow hidden md:block absolute top-24 left-8 w-24 text-[#1640a6]/18"
      >
        <path
          d="M25 46 H83 C93 46 99 39 98 31 C97 23 90 19 82 20 C79 11 70 6 60 8 C52 9 46 14 44 21 C36 18 26 22 23 30 C16 31 12 36 14 41 C16 44 20 46 25 46 Z"
          fill="rgba(255,255,255,0.88)"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        viewBox="0 0 120 70"
        className="animate-float-reverse hidden lg:block absolute top-28 right-10 w-28 opacity-40"
        style={{ animationDelay: '-2s' }}
      >
        <path d="M16 58 A44 44 0 0 1 104 58" fill="none" stroke="#0f2e7a" strokeWidth="5" strokeLinecap="round" />
        <path d="M25 58 A35 35 0 0 1 95 58" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <path d="M34 58 A26 26 0 0 1 86 58" fill="none" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" />
        <path d="M43 58 A17 17 0 0 1 77 58" fill="none" stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round" />
      </svg>

      <svg
        viewBox="0 0 64 64"
        className="animate-float-reverse hidden xl:block absolute top-[54%] left-10 w-12 opacity-35"
        style={{ animationDelay: '-4s' }}
      >
        <path d="M32 54 V28" stroke="#0f2e7a" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M32 32 C22 30 14 23 15 14 C24 14 31 20 32 32 Z"
          fill="#38bdf8"
          stroke="#0f2e7a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M32 29 C41 27 49 20 48 11 C39 11 33 17 32 29 Z"
          fill="#60a5fa"
          stroke="#0f2e7a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        viewBox="0 0 80 60"
        className="animate-float-slow hidden xl:block absolute top-[62%] right-12 w-16 text-[#1d4ed8]/30"
        style={{ animationDelay: '-3.5s' }}
      >
        <path
          d="M8 29 L70 10 L47 50 L36 35 L8 29 Z"
          fill="rgba(255, 255, 255, 0.85)"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M70 10 L36 35" stroke="currentColor" strokeWidth="2.2" />
      </svg>

      <svg
        viewBox="0 0 70 70"
        className="animate-float-slow hidden md:block absolute bottom-16 left-14 w-12 opacity-45"
        style={{ animationDelay: '-6s' }}
      >
        <path
          d="M28 10 Q28 28 46 28 Q28 28 28 46 Q28 28 10 28 Q28 28 28 10 Z"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M52 40 Q52 49 61 49 Q52 49 52 58 Q52 49 43 49 Q52 49 52 40 Z"
          fill="#2563eb"
        />
      </svg>

      <svg
        viewBox="0 0 64 64"
        className="animate-float-reverse hidden md:block absolute bottom-16 right-16 w-11 opacity-30"
        style={{ animationDelay: '-1.5s' }}
      >
        <path
          d="M32 52 C17 42 10 33 10 23 C10 15 16 10 23 10 C27.5 10 30.6 12.6 32 15.8 C33.4 12.6 36.5 10 41 10 C48 10 54 15 54 23 C54 33 47 42 32 52 Z"
          fill="#60a5fa"
          stroke="#1640a6"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>

      {musicPlaying && (
        <>
          <svg
            viewBox="0 0 40 40"
            className="animate-float-slow absolute top-36 left-[18%] w-7 text-[#1d4ed8]/45"
          >
            <path d="M16 29 V10 L31 7 V25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12.5" cy="29.5" r="4" fill="currentColor" />
            <circle cx="27.5" cy="25.5" r="4" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 40 40"
            className="animate-float-reverse absolute bottom-28 right-[20%] w-6 text-[#0f2e7a]/45"
            style={{ animationDelay: '-2.5s' }}
          >
            <path d="M20 30 V10 L30 13" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="30" r="4.2" fill="currentColor" />
          </svg>
        </>
      )}
    </div>
  );
};
