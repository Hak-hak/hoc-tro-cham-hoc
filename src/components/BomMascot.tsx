import React, { useState } from 'react';
import welcomeImg from '../assets/images/bom_potato_welcome_1796969960419.jpg';
import studyImg from '../assets/images/bom_potato_study_1796969960872.jpg';
import cheerImg from '../assets/images/bom_potato_cheer_1796969963100.jpg';
import graduateImg from '../assets/images/bom_potato_graduate_1796969961951.jpg';

export type BomPose = 'welcome' | 'study' | 'cheer' | 'graduate';

const POSE_SRC: Record<BomPose, { src: string; alt: string }> = {
  welcome: {
    src: welcomeImg,
    alt: 'Học trò chăm học đang vẫy tay chào và cầm bút chì cam',
  },
  study: {
    src: studyImg,
    alt: 'Học trò chăm học đeo kính tròn đang chăm chú đọc sổ tay sketchnote',
  },
  cheer: {
    src: cheerImg,
    alt: 'Học trò chăm học đang nhảy lên ăn mừng cùng ngôi sao vàng cam',
  },
  graduate: {
    src: graduateImg,
    alt: 'Học trò chăm học đội mũ cử nhân và ôm cuộn chứng nhận',
  },
};

export const BOM_GRADUATE_SRC = graduateImg;

interface BomMascotProps {
  pose: BomPose;
  className?: string;
  bobbing?: boolean;
  blend?: boolean;
}

export const BomMascot: React.FC<BomMascotProps> = ({
  pose,
  className = 'w-32 h-32',
  bobbing = false,
  blend = true,
}) => {
  const [failed, setFailed] = useState(false);
  const meta = POSE_SRC[pose];

  if (failed) {
    return (
      <svg
        viewBox="0 0 120 120"
        className={`${className} ${bobbing ? 'animate-mascot-bob' : ''} select-none shrink-0`}
        role="img"
        aria-label={meta.alt}
      >
        <path d="M60 28 C60 18, 52 12, 44 14 C44 22, 52 26, 60 25" fill="#74b816" stroke="#4a2c16" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M60 28 C61 17, 69 12, 77 15 C76 23, 68 26, 60 25" fill="#82c91e" stroke="#4a2c16" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="60" cy="68" rx="33" ry="38" fill="#f1c27d" stroke="#4a2c16" strokeWidth="3" />
        <path d="M32 50 Q42 28 60 32 Q78 28 88 50 Q76 42 68 48 Q60 38 52 48 Q44 42 32 50 Z" fill="#c68b53" stroke="#4a2c16" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="48" cy="63" r="4.5" fill="#3a2010" />
        <circle cx="72" cy="63" r="4.5" fill="#3a2010" />
        <circle cx="46.5" cy="61.5" r="1.5" fill="#ffffff" />
        <circle cx="70.5" cy="61.5" r="1.5" fill="#ffffff" />
        <ellipse cx="40" cy="70" rx="5.5" ry="3" fill="#ff926b" opacity="0.7" />
        <ellipse cx="80" cy="70" rx="5.5" ry="3" fill="#ff926b" opacity="0.7" />
        <path d="M52 70 Q60 79 68 70" fill="none" stroke="#4a2c16" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="30" y="78" width="60" height="11" rx="5.5" fill="#0a6962" stroke="#064540" strokeWidth="2" />
        <rect x="66" y="84" width="12" height="17" rx="4" fill="#0a6962" stroke="#064540" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <img
      src={meta.src}
      alt={meta.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain select-none shrink-0 ${
        blend ? 'mix-blend-multiply' : ''
      } ${bobbing ? 'animate-mascot-bob' : ''}`}
      draggable={false}
    />
  );
};
