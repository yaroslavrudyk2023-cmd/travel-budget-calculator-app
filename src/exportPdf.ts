import { jsPDF } from 'jspdf';
import type { Category, TripData } from './types';

interface ExportPdfOptions {
  trip: TripData;
  totalExpenses: number;
  balance: number;
  usedPercent: number;
  filter: Category | 'all';
}

function money(value: number): string {
  return `${new Intl.NumberFormat('uk-UA', {
    maximumFractionDigits: 2,
  }).format(Math.abs(value))} грн`;
}

function wrapText(doc: jsPDF, text: string, maxWidth: number): string[] {
  return doc.splitTextToSize(text, maxWidth);
}

export function exportTripToPdf({
  trip,
  totalExpenses,
  balance,
  usedPercent,
  filter,
}: ExportPdfOptions): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Заголовок звіту
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(17, 24, 39);
  doc.text('Звіт: калькулятор бюджету подорожі', margin, y);
  y += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(75, 85, 99);
  doc.text(
    `Сформовано: ${new Date().toLocaleDateString('uk-UA')}`,
    margin,
    y
  );
  y += 6;

  doc.setDrawColor(15, 118, 110);
  doc.setLineWidth(0.8);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  // Налаштування подорожі
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 24, 39);
  doc.text('Налаштування подорожі', margin, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(75, 85, 99);

  const tripName = trip.name.trim() ? trip.name.trim() : '(не вказано)';
  for (const line of wrapText(doc, `Назва подорожі: ${tripName}`, contentWidth)) {
    doc.text(line, margin, y);
    y += 5.5;
  }
  doc.text(
    `Загальний бюджет: ${trip.budget > 0 ? money(trip.budget) : '(не вказано)'}`,
    margin,
    y
  );
  y += 10;

  // Підсумок бюджету
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 24, 39);
  doc.text('Підсумок бюджету', margin, y);
  y += 6;

  const isOverBudget = balance < 0;
  const summaryRows: Array<[string, string]> = [
    ['Бюджет', money(trip.budget)],
    ['Сума витрат', money(totalExpenses)],
    [isOverBudget ? 'Перевищення' : 'Залишок', money(balance)],
    ['Використано бюджету', `${Math.round(usedPercent)}%`],
  ];

  for (const [label, value] of summaryRows) {
    const isNegative = isOverBudget && label !== 'Бюджет' && label !== 'Сума витрат';
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(75, 85, 99);
    doc.text(`${label}:`, margin, y);
    doc.setFont('helvetica', 'normal');
    if (isNegative) {
      doc.setTextColor(185, 28, 28);
    } else {
      doc.setTextColor(17, 24, 39);
    }
    doc.text(value, margin + 60, y);
    y += 6;
  }
  y += 4;

  if (isOverBudget) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(185, 28, 28);
    for (const line of wrapText(
      doc,
      `Увага: витрати перевищують бюджет на ${money(balance)}!`,
      contentWidth
    )) {
      doc.text(line, margin, y);
      y += 5.5;
    }
  }
  y += 4;

  // Таблиця витрат
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(17, 24, 39);
  doc.text('Таблиця витрат', margin, y);
  y += 7;

  const shownExpenses =
    filter === 'all'
      ? trip.expenses
      : trip.expenses.filter((expense) => expense.category === filter);

  if (shownExpenses.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(75, 85, 99);
    doc.text('Витрати відсутні.', margin, y);
  } else {
    const columns = ['Назва', 'Категорія', 'Ціна', 'К-ть', 'Вартість'];
    const colWidths = [60, 35, 28, 15, 32];
    const rowHeight = 8;

    // Шапка таблиці
    doc.setFillColor(15, 118, 110);
    doc.rect(margin, y - 5, contentWidth, rowHeight + 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    let x = margin + 2;
    columns.forEach((col, i) => {
      doc.text(col, x, y);
      x += colWidths[i];
    });
    y += rowHeight;

    // Рядки таблиці
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    shownExpenses.forEach((expense, index) => {
      if (y > pageHeight - margin - 10) {
        doc.addPage();
        y = margin + 5;
      }

      if (index % 2 === 1) {
        doc.setFillColor(238, 241, 246);
        doc.rect(margin, y - 4.5, contentWidth, rowHeight, 'F');
      }

      doc.setTextColor(17, 24, 39);
      const cells = [
        expense.name,
        expense.category,
        money(expense.price),
        String(expense.quantity),
        money(expense.price * expense.quantity),
      ];
      x = margin + 2;
      cells.forEach((cell, i) => {
        const maxChars = Math.floor(colWidths[i] / 1.9);
        const text =
          cell.length > maxChars ? `${cell.slice(0, maxChars - 1)}…` : cell;
        doc.text(text, x, y);
        x += colWidths[i];
      });
      y += rowHeight;
    });

    // Підсумковий рядок
    const filteredTotal = shownExpenses.reduce(
      (sum, expense) => sum + expense.price * expense.quantity,
      0
    );
    if (y > pageHeight - margin - 10) {
      doc.addPage();
      y = margin + 5;
    }
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(17, 115, 110);
    const totalLabel = filter === 'all' ? 'Всього витрат:' : `Всього (${filter}):`;
    doc.text(totalLabel, margin + 2, y);
    doc.text(money(filteredTotal), margin + 2 + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3], y);
  }

  // Примітка про фільтр
  if (filter !== 'all') {
    y += 8;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    doc.text(
      `Звіт містить тільки витрати категорії «${filter}». Загальний підсумок бюджету враховує всі витрати.`,
      margin,
      y
    );
  }

  const baseName = trip.name.trim()
    ? `zvit-${trip.name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-')}`
    : 'zvit-podorozh';

  doc.save(`${baseName}.pdf`);
}
