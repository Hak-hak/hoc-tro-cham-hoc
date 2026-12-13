import React, { useEffect, useState } from 'react';
import { ArrowLeft, Plus, Sparkles, Trash2 } from 'lucide-react';
import { SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { Material, MaterialItem, cleanItems, parseManual } from '../utils/materials';
import { useCapability } from '../utils/platform';

const EXAMPLE = `Câu 1: Số nguyên tố nhỏ nhất là số nào?
A. 1
*B. 2
C. 3
D. 5
Giải thích: 2 là số nguyên tố nhỏ nhất.

Câu 2: Nêu hai trạng thái của nước.
Đáp án: Nước ở thể lỏng và thể rắn.
Từ khóa: lỏng, rắn`;

const box = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:border-[#1640a6]';
const btn = 'btn-bouncy inline-flex items-center justify-center gap-2 h-11 px-5 rounded-2xl text-sm font-bold disabled:opacity-40';

/* eslint-disable @typescript-eslint/no-explicit-any */
async function readFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (name.endsWith('.docx')) {
    const mammoth: any = await import('mammoth');
    const r = await (mammoth.default ?? mammoth).extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return r.value;
  }
  if (name.endsWith('.pdf')) {
    const pdfjs = await import('pdfjs-dist');
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    let out = '';
    for (let p = 1; p <= doc.numPages; p++) {
      const content = await (await doc.getPage(p)).getTextContent();
      out += content.items.map((i: any) => i.str + (i.hasEOL ? '\n' : '')).join('') + '\n';
    }
    return out;
  }
  return file.text();
}

export const MaterialsManager: React.FC<{ db: any; materials: Material[]; onGoHome: () => void }> = ({
  db,
  materials,
  onGoHome,
}) => {
  const sample = useCapability('sample');
  const [subjectId, setSubjectId] = useState<SubjectId>('math');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [count, setCount] = useState(10);
  const [items, setItems] = useState<MaterialItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmId, setConfirmId] = useState('');
  const [canImages, setCanImages] = useState(false);

  useEffect(() => {
    sample?.limits?.().then((l: any) => setCanImages(Boolean(l?.images))).catch(() => {});
  }, [sample]);

  const onFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    setMessage('');
    setBusy(true);
    try {
      for (const file of files) {
        if (file.type.startsWith('image/')) {
          if (canImages) setImages((prev) => [...prev, file]);
          else setMessage('Ở đây chưa đọc được ảnh. Hãy dùng file Word, PDF hoặc dán chữ.');
          continue;
        }
        const content = (await readFile(file)).trim();
        if (!content) setMessage(`Không lấy được chữ từ "${file.name}" (có thể là bản scan).`);
        else setText((prev) => (prev ? `${prev}\n\n${content}` : content));
      }
    } catch {
      setMessage('Không đọc được file. Hãy thử file .docx, .pdf, .txt hoặc dán chữ.');
    }
    setBusy(false);
  };

  const parse = () => {
    const { items: parsed, skipped } = parseManual(text);
    setItems(parsed);
    setMessage(
      `Nhận được ${parsed.length} câu${skipped ? `, bỏ qua ${skipped} đoạn chưa đúng mẫu` : ''}.`
    );
  };

  const generate = async () => {
    setBusy(true);
    setMessage('AI đang soạn câu hỏi, chờ khoảng một phút...');
    try {
      const subject = SUBJECTS.find((s) => s.id === subjectId)!;
      const prompt = `Bạn soạn câu hỏi ôn tập môn ${subject.name} lớp 6 bằng tiếng Việt (môn Tiếng Anh thì câu hỏi bằng tiếng Anh, giải thích tiếng Việt).
Chỉ dựa vào tài liệu bên dưới${images.length ? ' và các ảnh đính kèm' : ''}. Soạn ${count} câu, chủ yếu trắc nghiệm 4 phương án. Nếu tài liệu đã có sẵn câu hỏi thì giữ nguyên nội dung câu hỏi.
Trả về DUY NHẤT một mảng JSON. Mỗi phần tử là {"type":"mcq","prompt":"","options":["","","",""],"correctIndex":0,"explanation":""} hoặc {"type":"essay","prompt":"","answer":"","keywords":[""],"explanation":""}.
options không kèm chữ A, B, C, D.

TÀI LIỆU:
${text.slice(0, 30000)}`;
      const result = await sample.json(prompt, images.length ? { images } : undefined);
      const next = cleanItems(Array.isArray(result) ? result : result?.value);
      setItems(next);
      setMessage(
        next.length
          ? `AI soạn được ${next.length} câu. Hãy kiểm tra từng đáp án trước khi lưu.${text.length > 30000 ? ' Tài liệu dài nên AI chỉ đọc phần đầu.' : ''}`
          : 'AI chưa trả về câu hỏi hợp lệ. Hãy thử lại.'
      );
    } catch (err: any) {
      setMessage(`AI chưa soạn được (${err?.code ?? 'lỗi'}). Hãy thử lại sau hoặc nhập theo mẫu.`);
    }
    setBusy(false);
  };

  const save = async () => {
    setBusy(true);
    try {
      const id = Date.now().toString(36);
      await db.collection('materials').doc(id).set({
        subjectId,
        title: title.trim(),
        createdAt: new Date().toISOString(),
        items,
      });
      setItems([]);
      setText('');
      setTitle('');
      setImages([]);
      setMessage('Đã lưu. Câu hỏi mới đã có trong môn học.');
    } catch {
      setMessage('Chưa lưu được (tài liệu quá lớn hoặc bạn không có quyền). Hãy chia nhỏ rồi thử lại.');
    }
    setBusy(false);
  };

  const remove = async (id: string) => {
    if (confirmId !== id) return setConfirmId(id);
    try {
      await db.collection('materials').doc(id).delete();
    } catch {
      setMessage('Chưa xóa được. Hãy thử lại.');
    }
    setConfirmId('');
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-7 space-y-6">
      <button type="button" onClick={onGoHome} className={`${btn} bg-white border border-slate-200 text-[#0f2e7a]`}>
        <ArrowLeft className="w-4 h-4" /> Tất cả môn học
      </button>

      <section className="sketch-card p-5 space-y-3">
        <h1 className="text-xl font-bold text-[#0f2e7a]">Thêm tài liệu ôn tập mới</h1>
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1 text-sm font-bold">
            Môn
            <select className={box} value={subjectId} onChange={(e) => setSubjectId(e.target.value as SubjectId)}>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm font-bold">
            Tên tài liệu
            <input className={box} value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} placeholder="Ví dụ: Đề ôn giữa kì 2" />
          </label>
        </div>
        <label className="block space-y-1 text-sm font-bold">
          Chọn file (Word, PDF, TXT{canImages ? ', ảnh chụp' : ''})
          <input type="file" multiple accept={`.docx,.pdf,.txt,.md${canImages ? ',image/*' : ''}`} onChange={onFiles} className={box} />
        </label>
        {images.length > 0 && (
          <p className="text-xs font-semibold">
            {images.length} ảnh đã chọn ·{' '}
            <button type="button" className="underline" onClick={() => setImages([])}>Bỏ ảnh</button>
          </p>
        )}
        <label className="block space-y-1 text-sm font-bold">
          Nội dung (dán tài liệu, hoặc gõ câu hỏi theo mẫu)
          <textarea className={`${box} min-h-56`} value={text} onChange={(e) => setText(e.target.value)} placeholder={EXAMPLE} />
        </label>
        <p className="text-xs font-medium text-slate-500">
          Nhập theo mẫu: mỗi câu cách nhau một dòng trống, dấu * đánh dấu đáp án đúng.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={busy || !text.trim()} onClick={parse} className={`${btn} bg-white border border-[#1640a6]/40 text-[#0f2e7a]`}>
            Đọc câu hỏi theo mẫu
          </button>
          {sample && (
            <>
              <button type="button" disabled={busy || (!text.trim() && !images.length)} onClick={generate} className={`${btn} btn-cobalt-primary`}>
                <Sparkles className="w-4 h-4" /> AI soạn câu hỏi
              </button>
              <select aria-label="Số câu AI soạn" className="rounded-xl border border-slate-300 bg-white px-2 h-11 text-sm font-bold" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[5, 10, 20, 30].map((n) => (
                  <option key={n} value={n}>{n} câu</option>
                ))}
              </select>
            </>
          )}
        </div>
        {message && <p role="status" className="text-sm font-bold text-[#1640a6]">{message}</p>}

        {items.length > 0 && (
          <div className="space-y-2 border-t border-slate-200 pt-3">
            {items.map((it, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-3 text-sm flex gap-3 justify-between">
                <div className="min-w-0">
                  <p className="font-bold whitespace-pre-line">{i + 1}. {it.prompt}</p>
                  {it.type === 'mcq' ? (
                    it.options!.map((o, j) => (
                      <label key={j} className="flex items-center gap-2 py-0.5">
                        <input
                          type="radio"
                          name={`q${i}`}
                          checked={it.correctIndex === j}
                          onChange={() => setItems((prev) => prev.map((p, k) => (k === i ? { ...p, correctIndex: j } : p)))}
                        />
                        <span>{o}</span>
                      </label>
                    ))
                  ) : (
                    <p className="whitespace-pre-line text-slate-600">Đáp án: {it.answer}</p>
                  )}
                </div>
                <button type="button" aria-label={`Bỏ câu ${i + 1}`} onClick={() => setItems((prev) => prev.filter((_, k) => k !== i))} className="self-start text-slate-500">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button type="button" disabled={busy || !title.trim()} onClick={save} className={`${btn} btn-cobalt-primary w-full`}>
              <Plus className="w-4 h-4" /> {title.trim() ? `Lưu ${items.length} câu` : 'Nhập tên tài liệu để lưu'}
            </button>
          </div>
        )}
      </section>

      <section className="sketch-card p-5 space-y-2">
        <h2 className="text-lg font-bold text-[#0f2e7a]">Tài liệu đã thêm ({materials.length})</h2>
        {materials.length === 0 && <p className="text-sm text-slate-500">Chưa có tài liệu nào.</p>}
        {materials.map((m) => (
          <div key={m.id} className="flex items-center justify-between gap-3 text-sm border-b border-slate-100 py-2">
            <span className="font-semibold min-w-0">
              {m.title} · {SUBJECTS.find((s) => s.id === m.subjectId)?.name} · {m.items.length} câu
            </span>
            <button type="button" onClick={() => remove(m.id)} className="font-bold text-red-600 whitespace-nowrap">
              {confirmId === m.id ? 'Bấm lần nữa để xóa' : 'Xóa'}
            </button>
          </div>
        ))}
      </section>
    </main>
  );
};
