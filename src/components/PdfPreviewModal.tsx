import React from 'react';
import { FileText, X } from 'lucide-react';
import { SubjectConfig } from '../types';
import { PDF_PAGES } from '../data/pdfPages';

interface PdfPreviewModalProps {
  subject: SubjectConfig | null;
  onClose: () => void;
}

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({ subject, onClose }) => {
  if (!subject || !subject.pdfPath) return null;
  const pages = PDF_PAGES[subject.id] ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1f5c]/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Đề cương gốc ${subject.outlineTitle}`}
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-4xl h-[85vh] bg-white rounded-2xl border border-[#0f2e7a]/20 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-[#1640a6] shrink-0" />
            <h2 className="text-base font-bold text-[#0f2e7a] truncate">
              Đề cương gốc · {subject.outlineTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ xem đề cương"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-auto bg-slate-100 p-3 space-y-3">
          {pages.map((file, i) => (
            <img
              key={file}
              src={`./pdf/${file}`}
              loading="lazy"
              alt={`Trang ${i + 1} đề cương ${subject.outlineTitle}`}
              className="w-full max-w-3xl mx-auto bg-white shadow"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
