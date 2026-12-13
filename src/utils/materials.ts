import { useEffect, useState } from 'react';
import { Question, SubjectConfig, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { use } from './platform';

export interface MaterialItem {
  type: 'mcq' | 'essay';
  prompt: string;
  options?: string[];
  correctIndex?: number;
  answer?: string;
  keywords?: string[];
  explanation?: string;
}

export interface Material {
  id: string;
  subjectId: SubjectId;
  title: string;
  createdAt: string;
  items: MaterialItem[];
}

export const MATERIAL_PREFIX = 'mat-';
const BASE = SUBJECTS.map((s) => ({ ...s }));

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

/** Keep only well-formed items: data comes from the shared store or from AI. */
export function cleanItems(raw: unknown): MaterialItem[] {
  if (!Array.isArray(raw)) return [];
  const out: MaterialItem[] = [];
  for (const r of raw) {
    const prompt = str(r?.prompt);
    if (!prompt) continue;
    const explanation = str(r.explanation);
    if (r.type === 'mcq') {
      const options = Array.isArray(r.options) ? r.options.map(str) : [];
      const c = Number(r.correctIndex);
      if (options.length !== 4 || options.some((o: string) => !o) || ![0, 1, 2, 3].includes(c)) continue;
      out.push({ type: 'mcq', prompt, options, correctIndex: c, explanation });
    } else if (r.type === 'essay') {
      const answer = str(r.answer);
      if (!answer) continue;
      const keywords = Array.isArray(r.keywords) ? r.keywords.map(str).filter(Boolean) : [];
      out.push({ type: 'essay', prompt, answer, keywords, explanation });
    }
  }
  return out;
}

function toQuestions(m: Material): Question[] {
  return m.items.map((it, i) => {
    const base = {
      id: `${MATERIAL_PREFIX}${m.id}-${i}`,
      partLabel: `Tài liệu mới · ${m.title}`,
      outlineNumber: `Câu ${i + 1}`,
      prompt: it.prompt,
      explanation: it.explanation || (it.type === 'essay' ? 'Đối chiếu bài làm với đáp án mẫu.' : `Đáp án đúng: ${it.options![it.correctIndex!]}`),
      remedial: [] as never,
    };
    if (it.type === 'mcq') {
      return {
        ...base,
        type: 'mcq',
        options: it.options as [string, string, string, string],
        correctIndex: it.correctIndex as 0 | 1 | 2 | 3,
      };
    }
    const keys = it.keywords?.length ? it.keywords : [it.answer!];
    return {
      ...base,
      type: 'essay',
      rubricPoints: keys.map((k) => ({ label: k, keywords: [k] })),
      modelAnswer: it.answer!.split('\n').filter(Boolean),
    };
  });
}

function apply(materials: Material[]) {
  BASE.forEach((base, i) => {
    const extra = materials.filter((m) => m.subjectId === base.id).flatMap(toQuestions);
    SUBJECTS[i] = extra.length
      ? {
          ...base,
          questions: [...base.questions, ...extra],
          countSummary: `${base.countSummary} · +${extra.length} câu tài liệu mới`,
        }
      : base;
  });
}

export function useMaterials() {
  const [state, setState] = useState<{ materials: Material[]; version: number; db: unknown }>({
    materials: [],
    version: 0,
    db: null,
  });
  useEffect(() => {
    let stop: (() => void) | undefined;
    let dead = false;
    use('db').then((db) => {
      if (!db || dead) return;
      setState((s) => ({ ...s, db }));
      stop = db.collection('materials').onSnapshot(
        (snap: { docs: { id: string; data: () => Record<string, unknown> }[] }) => {
          const materials = snap.docs
            .map((d) => {
              const v = d.data();
              return {
                id: d.id,
                subjectId: v.subjectId as SubjectId,
                title: str(v.title) || 'Tài liệu',
                createdAt: str(v.createdAt),
                items: cleanItems(v.items),
              };
            })
            .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
          apply(materials);
          setState((s) => ({ ...s, materials, version: s.version + 1 }));
        },
        () => {}
      );
    });
    return () => {
      dead = true;
      stop?.();
    };
  }, []);
  return state;
}

export function subjectList(): SubjectConfig[] {
  return SUBJECTS;
}

/** "Câu ..." blocks separated by blank lines; * marks the right option. */
export function parseManual(text: string): { items: MaterialItem[]; skipped: number } {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const raw = blocks.map((block) => {
    let prompt = '';
    let answer = '';
    let explanation = '';
    let keywords: string[] = [];
    let correctIndex = -1;
    let mode: 'prompt' | 'answer' | 'explain' = 'prompt';
    const options: string[] = [];
    for (const line of block.split('\n').map((l) => l.trim())) {
      let m;
      if ((m = line.match(/^(\*?)\s*([A-D])[.)]\s*(.+)$/))) {
        if (m[1]) correctIndex = options.length;
        options.push(m[3]);
      } else if ((m = line.match(/^Giải thích\s*:\s*(.*)$/i))) {
        explanation = m[1];
        mode = 'explain';
      } else if ((m = line.match(/^Đáp án\s*:\s*(.*)$/i))) {
        answer = m[1];
        mode = 'answer';
      } else if ((m = line.match(/^Từ khóa\s*:\s*(.*)$/i))) {
        keywords = m[1].split(/[,;]/);
      } else if (mode === 'answer') answer += `\n${line}`;
      else if (mode === 'explain') explanation += ` ${line}`;
      else prompt += `${prompt ? '\n' : ''}${line.replace(/^Câu\s*\d+\s*[:.]\s*/i, '')}`;
    }
    if (options.length && correctIndex < 0) correctIndex = 'ABCD'.indexOf(answer.trim().toUpperCase() || '?');
    return options.length
      ? { type: 'mcq', prompt, options, correctIndex, explanation }
      : { type: 'essay', prompt, answer, keywords, explanation };
  });
  const items = cleanItems(raw);
  return { items, skipped: blocks.length - items.length };
}
