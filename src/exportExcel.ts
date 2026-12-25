import ExcelJS from 'exceljs';
import type { Category, TripData } from './types';

interface ExportExcelOptions {
  trip: TripData;
  totalExpenses: number;
  balance: number;
  usedPercent: number;
  filter: Category | 'all';
}

const HEADER_FILL = 'FF0F766E';
const STRIPE_FILL = 'FFEEF1F6';
const ACCENT_TEXT = 'FF0F766E';
const DANGER_TEXT = 'FFB91C1C';

export async function exportTripToExcel({
  trip,
  totalExpenses,
  balance,
  usedPercent,
  filter,
}: ExportExcelOptions): Promise<void> {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Звіт', {
    properties: { defaultColWidth: 14 },
  });

  sheet.columns = [
    { width: 34 },
    { width: 18 },
    { width: 16 },
    { width: 10 },
    { width: 18 },
  ];

  const isOverBudget = balance < 0;

  // Заголовок звіту
  sheet.mergeCells('A1:E1');
  const title = sheet.getCell('A1');
  title.value = 'Звіт: калькулятор бюджету подорожі';
  title.font = { bold: true, size: 16 };
  title.alignment = { horizontal: 'center', vertical: 'middle' };
  sheet.getRow(1).height = 26;

  sheet.mergeCells('A2:E2');
  const generated = sheet.getCell('A2');
  generated.value = `Сформовано: ${new Date().toLocaleDateString('uk-UA')}`;
  generated.font = { size: 10, color: { argb: 'FF757575' } };
  generated.alignment = { horizontal: 'center' };

  // Налаштування подорожі
  sheet.mergeCells('A4:E4');
  const sectionTrip = sheet.getCell('A4');
  sectionTrip.value = 'Налаштування подорожі';
  sectionTrip.font = { bold: true, size: 12 };

  const tripName = trip.name.trim() ? trip.name.trim() : '(не вказано)';
  const settingsRows: Array<[string, string | number]> = [
    ['Назва подорожі', tripName],
    ['Загальний бюджет', trip.budget > 0 ? trip.budget : '(не вказано)'],
  ];
  settingsRows.forEach(([label, value], index) => {
    const row = sheet.getRow(5 + index);
    row.getCell(1).value = label;
    row.getCell(1).font = { bold: true };
    row.getCell(2).value = value;
    if (index === 1 && typeof value === 'number') {
      row.getCell(2).numFmt = '#,##0.00 "грн"';
    }
  });

  // Підсумок бюджету
  sheet.mergeCells('A8:E8');
  const sectionSummary = sheet.getCell('A8');
  sectionSummary.value = 'Підсумок бюджету';
  sectionSummary.font = { bold: true, size: 12 };

  const summaryRows: Array<[string, string | number, string | null]> = [
    ['Бюджет', trip.budget, '#,##0.00 "грн"'],
    ['Сума витрат', totalExpenses, '#,##0.00 "грн"'],
    [isOverBudget ? 'Перевищення' : 'Залишок', balance, '#,##0.00 "грн"'],
    ['Використано бюджету', `${Math.round(usedPercent)}%`, null],
  ];

  summaryRows.forEach(([label, value, numFmt], index) => {
    const row = sheet.getRow(9 + index);
    row.getCell(1).value = label;
    row.getCell(1).font = { bold: true };
    const valueCell = row.getCell(2);
    valueCell.value = value;
    if (numFmt) valueCell.numFmt = numFmt;
    if (index === 2 && isOverBudget) {
      valueCell.font = { bold: true, color: { argb: DANGER_TEXT } };
    }
  });

  if (isOverBudget) {
    sheet.mergeCells('A13:E13');
    const warning = sheet.getCell('A13');
    warning.value = `Увага: витрати перевищують бюджет на ${Math.abs(balance).toLocaleString('uk-UA')} грн!`;
    warning.font = { bold: true, color: { argb: DANGER_TEXT } };
  }

  // Таблиця витрат
  const tableStartRow = 15;
  sheet.mergeCells(`A${tableStartRow}:E${tableStartRow}`);
  const sectionTable = sheet.getCell(`A${tableStartRow}`);
  sectionTable.value = 'Таблиця витрат';
  sectionTable.font = { bold: true, size: 12 };

  const headerRowIndex = tableStartRow + 1;
  const headerRow = sheet.getRow(headerRowIndex);
  ['Назва', 'Категорія', 'Ціна', 'К-ть', 'Вартість'].forEach((header, index) => {
    const cell = headerRow.getCell(index + 1);
    cell.value = header;
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: HEADER_FILL },
    };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' },
    };
  });

  const shownExpenses =
    filter === 'all'
      ? trip.expenses
      : trip.expenses.filter((expense) => expense.category === filter);

  if (shownExpenses.length === 0) {
    const emptyRow = sheet.getRow(headerRowIndex + 1);
    sheet.mergeCells(`A${emptyRow.number}:E${emptyRow.number}`);
    emptyRow.getCell(1).value = 'Витрати відсутні.';
    emptyRow.getCell(1).font = { italic: true, color: { argb: 'FF757575' } };
  } else {
    shownExpenses.forEach((expense, index) => {
      const row = sheet.getRow(headerRowIndex + 1 + index);
      const values = [
        expense.name,
        expense.category,
        expense.price,
        expense.quantity,
        expense.price * expense.quantity,
      ];
      values.forEach((value, colIndex) => {
        const cell = row.getCell(colIndex + 1);
        cell.value = value;
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFE5E7EB' } },
          left: { style: 'thin', color: { argb: 'FFE5E7EB' } },
          bottom: { style: 'thin', color: { argb: 'FFE5E7EB' } },
          right: { style: 'thin', color: { argb: 'FFE5E7EB' } },
        };
        if (colIndex === 2 || colIndex === 4) {
          cell.numFmt = '#,##0.00 "грн"';
        }
        if (index % 2 === 1) {
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: STRIPE_FILL },
          };
        }
      });
    });

    // Підсумковий рядок
    const filteredTotal = shownExpenses.reduce(
      (sum, expense) => sum + expense.price * expense.quantity,
      0
    );
    const totalRowIndex = headerRowIndex + shownExpenses.length + 1;
    const totalRow = sheet.getRow(totalRowIndex);
    const totalLabel = filter === 'all' ? 'Всього витрат' : `Всього (${filter})`;
    sheet.mergeCells(`A${totalRowIndex}:D${totalRowIndex}`);
    const labelCell = totalRow.getCell(1);
    labelCell.value = totalLabel;
    labelCell.font = { bold: true, color: { argb: ACCENT_TEXT } };
    labelCell.alignment = { horizontal: 'right' };
    const totalCell = totalRow.getCell(5);
    totalCell.value = filteredTotal;
    totalCell.numFmt = '#,##0.00 "грн"';
    totalCell.font = { bold: true, color: { argb: ACCENT_TEXT } };
  }

  const noteRowIndex = headerRowIndex + Math.max(shownExpenses.length, 1) + 3;
  if (filter !== 'all') {
    const noteRow = sheet.getRow(noteRowIndex);
    sheet.mergeCells(`A${noteRowIndex}:E${noteRowIndex}`);
    noteRow.getCell(1).value = `Звіт містить тільки витрати категорії «${filter}». Загальний підсумок бюджету враховує всі витрати.`;
    noteRow.getCell(1).font = { italic: true, size: 9, color: { argb: 'FF757575' } };
  }

  const buffer = await workbook.xlsx.writeBuffer();

  const baseName = trip.name.trim()
    ? `zvit-${trip.name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-')}`
    : 'zvit-podorozh';

  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${baseName}.xlsx`;
  link.click();
  URL.revokeObjectURL(url);
}
