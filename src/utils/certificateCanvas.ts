import { BOM_GRADUATE_SRC } from '../components/BomMascot';

export interface CertificateMeta {
  title: string;
  praise: string;
}

export function getCertificateTier(percent: number): CertificateMeta {
  if (percent >= 90) {
    return {
      title: 'Siêu Sao Học Kì I',
      praise:
        'Thành tích thật xuất sắc! Sự chăm chỉ, cẩn thận và tinh thần tự giác của con khiến thầy cô và các bạn vô cùng tự hào. Hãy giữ vững phong độ tuyệt vời này khi bước vào phòng thi nhé!',
    };
  }
  if (percent >= 75) {
    return {
      title: 'Chiến Binh Chăm Chỉ',
      praise:
        'Con đã nắm rất chắc kiến thức trọng tâm và hoàn thành đề cương thật ấn tượng! Chỉ cần ôn nhẹ lại vài câu chưa tròn điểm nữa là con tự tin chinh phục điểm 9, 10 rồi!',
    };
  }
  return {
    title: 'Mầm Non Kiên Trì',
    praise:
      'Chúc mừng con đã vượt mốc 50% và không bỏ cuộc giữa chừng! Mỗi ngày cố gắng một chút cùng các bài bổ trợ của bạn Học trò chăm học, con chắc chắn sẽ tiến bộ vượt bậc!',
  };
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function downloadCertificatePng(downloads: any, params: {
  studentName: string;
  subjectTitle: string;
  score: number;
  total: number;
  percent: number;
  dateLabel: string;
}): Promise<void> {
  const { studentName, subjectTitle, score, total, percent, dateLabel } = params;
  const tier = getCertificateTier(percent);

  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1130;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const cobaltGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  cobaltGrad.addColorStop(0, '#0a1f5c');
  cobaltGrad.addColorStop(0.28, '#1640a6');
  cobaltGrad.addColorStop(0.55, '#0ea5e9');
  cobaltGrad.addColorStop(0.82, '#1d4ed8');
  cobaltGrad.addColorStop(1, '#0f2e7a');

  ctx.fillStyle = cobaltGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawRoundedRect(ctx, 34, 34, canvas.width - 68, canvas.height - 68, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.save();
  drawRoundedRect(ctx, 62, 62, canvas.width - 124, canvas.height - 124, 26);
  ctx.setLineDash([12, 8]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(15, 46, 122, 0.35)';
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(15, 46, 122, 0.05)';
  for (let x = 96; x < canvas.width - 96; x += 48) {
    for (let y = 96; y < canvas.height - 96; y += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const topGlow = ctx.createRadialGradient(260, 220, 10, 260, 220, 260);
  topGlow.addColorStop(0, 'rgba(37, 99, 235, 0.12)');
  topGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = topGlow;
  ctx.fillRect(64, 64, 520, 420);

  const botGlow = ctx.createRadialGradient(1340, 880, 10, 1340, 880, 280);
  botGlow.addColorStop(0, 'rgba(14, 165, 233, 0.12)');
  botGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = botGlow;
  ctx.fillRect(980, 620, 560, 440);

  ctx.textAlign = 'center';

  ctx.font = '700 24px Quicksand, sans-serif';
  ctx.fillStyle = '#1640a6';
  ctx.fillText('CHƯƠNG TRÌNH ÔN TẬP CUỐI HỌC KÌ I · LỚP 6 (2026 – 2027)', canvas.width / 2, 146);

  ctx.font = '700 74px Quicksand, sans-serif';
  ctx.fillStyle = '#0f2e7a';
  ctx.fillText('GIẤY CHỨNG NHẬN', canvas.width / 2, 236);

  drawRoundedRect(ctx, canvas.width / 2 - 200, 260, 400, 8, 4);
  ctx.fillStyle = cobaltGrad;
  ctx.fill();

  ctx.font = '600 28px Quicksand, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('Trân trọng khen ngợi em học sinh', canvas.width / 2, 336);

  ctx.font = '700 68px Quicksand, sans-serif';
  ctx.fillStyle = '#1640a6';
  ctx.fillText(studentName, canvas.width / 2, 426);

  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 330, 452);
  ctx.lineTo(canvas.width / 2 + 330, 452);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(22, 64, 166, 0.45)';
  ctx.stroke();

  ctx.font = '600 30px Quicksand, sans-serif';
  ctx.fillStyle = '#1e293b';
  ctx.fillText(
    `Đã hoàn thành xuất sắc đề cương môn ${subjectTitle}`,
    canvas.width / 2,
    520
  );

  drawRoundedRect(ctx, canvas.width / 2 - 340, 554, 680, 92, 24);
  ctx.fillStyle = '#eff6ff';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#0f2e7a';
  ctx.stroke();

  ctx.font = '700 36px Quicksand, sans-serif';
  ctx.fillStyle = '#0f2e7a';
  ctx.fillText(
    `Kết quả: ${score}/${total} câu (${percent}%)  ·  ${tier.title}`,
    canvas.width / 2,
    612
  );

  ctx.font = '600 26px Quicksand, sans-serif';
  ctx.fillStyle = '#334155';
  const praiseLines = wrapText(ctx, `“${tier.praise}”`, 1020);
  praiseLines.forEach((line, idx) => {
    ctx.fillText(line, canvas.width / 2, 712 + idx * 40);
  });

  await new Promise<void>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(img, 145, 760, 265, 265);
      ctx.restore();
      resolve();
    };
    img.onerror = () => resolve();
    img.src = BOM_GRADUATE_SRC;
  });

  const sealX = canvas.width / 2;
  const sealY = 918;
  ctx.save();
  ctx.fillStyle = '#1d4ed8';
  ctx.beginPath();
  ctx.moveTo(sealX - 36, sealY + 42);
  ctx.lineTo(sealX - 58, sealY + 114);
  ctx.lineTo(sealX - 24, sealY + 98);
  ctx.lineTo(sealX - 4, sealY + 116);
  ctx.lineTo(sealX + 6, sealY + 46);
  ctx.fill();

  ctx.fillStyle = '#0f2e7a';
  ctx.beginPath();
  ctx.moveTo(sealX + 36, sealY + 42);
  ctx.lineTo(sealX + 58, sealY + 114);
  ctx.lineTo(sealX + 24, sealY + 98);
  ctx.lineTo(sealX + 4, sealY + 116);
  ctx.lineTo(sealX - 6, sealY + 46);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(sealX, sealY, 64, 0, Math.PI * 2);
  ctx.fillStyle = '#fde047';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#d97706';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(sealX, sealY, 50, 0, Math.PI * 2);
  ctx.setLineDash([5, 4]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#b45309';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = '700 30px Quicksand, sans-serif';
  ctx.fillStyle = '#0f2e7a';
  ctx.fillText(`${percent}%`, sealX, sealY + 10);
  ctx.restore();

  const sigX = 1245;
  ctx.textAlign = 'center';
  ctx.font = '600 22px Quicksand, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(`Ngày hoàn thành: ${dateLabel}`, sigX, 875);
  ctx.font = '700 24px Quicksand, sans-serif';
  ctx.fillStyle = '#0f2e7a';
  ctx.fillText('Người trao tặng & cổ vũ', sigX, 916);
  ctx.font = '700 34px Quicksand, sans-serif';
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('From teachers with love!', sigX, 972);
  ctx.font = '600 18px Quicksand, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('Cùng bạn Học trò chăm học', sigX, 1006);

  const safeName = studentName.trim().replace(/\s+/g, '_');
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (blob) {
    const filename = `Chung_nhan_${safeName}_${percent}pct.png`;
    if (downloads) {
      await downloads.save({ filename, data: blob });
    } else {
      // Hosted outside Claude: a normal browser download.
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    }
  }
}
