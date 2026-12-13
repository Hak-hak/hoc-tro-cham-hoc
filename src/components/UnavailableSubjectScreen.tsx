import React from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { SubjectConfig, SubjectId } from '../types';
import { sound } from '../utils/sound';
import { BomMascot } from './BomMascot';

interface UnavailableSubjectScreenProps {
  subject: SubjectConfig;
  availableSubjects: SubjectConfig[];
  onStartSubject: (id: SubjectId) => void;
  onGoHome: () => void;
}

export const UnavailableSubjectScreen: React.FC<UnavailableSubjectScreenProps> = ({
  subject,
  availableSubjects,
  onStartSubject,
  onGoHome,
}) => {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <section className="rainbow-frame animate-pop-in">
        <div className="bg-white rounded-[calc(1.5rem-2.5px)] p-7 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <BomMascot pose="study" bobbing className="w-36 h-36" />
          </div>
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-bold text-[#1d4ed8]">
              Cam kết chính xác 100% theo đề cương gốc
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2e7a]">
              Môn {subject.name} chưa có file đề cương đính kèm
            </h1>
            <p className="text-sm sm:text-base font-medium text-slate-600 max-w-xl mx-auto leading-relaxed">
              Trong lúc chờ cập nhật, con chọn ôn các môn đã có đầy đủ đề cương bên dưới nhé!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {availableSubjects.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  sound.playSoftPop();
                  onStartSubject(s.id);
                }}
                className="btn-bouncy btn-cobalt-primary inline-flex items-center gap-1.5 h-11 px-5 rounded-2xl text-sm font-bold whitespace-nowrap"
              >
                <span>Ôn {s.outlineTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ))}
          </div>

          <div>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onGoHome();
              }}
              className="btn-bouncy inline-flex items-center gap-1.5 text-sm font-bold text-[#0f2e7a] hover:text-[#2563eb]"
            >
              <Home className="w-4 h-4" />
              <span>Quay lại màn hình Home</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
