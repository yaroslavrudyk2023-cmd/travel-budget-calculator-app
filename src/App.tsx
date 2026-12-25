import { useState } from 'react';
import './App.css';

type Tab = 'medical' | 'divisors' | 'production';
type MedicalField = 'mass' | 'height' | 'pulse';
type ProductionField = 'name' | 'volume';

interface MedicalRecord {
  id: number;
  employeeNumber: string;
  mass: number;
  height: number;
  pulse: number;
}

interface ProductionRecord {
  name: string;
  volume: number;
}

const initialMedicalRecords: MedicalRecord[] = [
  { id: 1, employeeNumber: '128', mass: 55, height: 1.6, pulse: 65 },
  { id: 2, employeeNumber: '256', mass: 89, height: 1.55, pulse: 80 },
  { id: 3, employeeNumber: '512', mass: 68, height: 1.88, pulse: 66 },
  { id: 4, employeeNumber: '768', mass: 70, height: 1.77, pulse: 92 },
  { id: 5, employeeNumber: '896', mass: 60, height: 1.9, pulse: 54 },
];

const initialProductionRecords: ProductionRecord[] = [
  { name: 'Завод «Фотон», м. Київ', volume: 2500000 },
  { name: 'Вінницька картографічна фабрика', volume: 15350000 },
  { name: 'Київський паперово-картонний комбінат', volume: 9700000 },
  { name: 'Дніпропетровський завод «Алюмаш»', volume: 93000000 },
  { name: 'НВО «Електронмаш», м. Київ', volume: 7600000 },
];

const tabs: { id: Tab; number: string; title: string }[] = [
  { id: 'medical', number: '01', title: 'Медичний огляд' },
  { id: 'divisors', number: '02', title: 'Кількість дільників' },
  { id: 'production', number: '03', title: 'Підприємства Києва' },
];

function formatNumber(value: number, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat('uk-UA', { maximumFractionDigits }).format(value);
}

function formatMoney(value: number): string {
  return `${formatNumber(value, 0)} грн`;
}

function getPulseStatus(pulse: number): string {
  if (pulse <= 0) return '—';
  if (pulse < 60) return 'Низький пульс';
  if (pulse <= 80) return 'Норма';
  return 'Підвищений пульс';
}

function getWeightStatus(index: number | null): string {
  if (index === null) return '—';
  if (index < 18) return 'Дуже мала маса!';
  if (index < 20) return 'Мала маса!';
  if (index <= 26) return 'Норма';
  if (index <= 31) return 'Перевищення норми!';
  return 'Треба худнути!';
}

function getStatusClass(value: string): string {
  if (value === 'Норма') return 'status status--ok';
  if (value === '—') return 'status';
  return 'status status--warning';
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('medical');
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(initialMedicalRecords);
  const [divisorInput, setDivisorInput] = useState('18');
  const [productionRecords, setProductionRecords] = useState<ProductionRecord[]>(initialProductionRecords);
  const [thresholdInput, setThresholdInput] = useState('10000000');

  const validDivisor = Number.isInteger(Number(divisorInput)) && Number(divisorInput) >= 1 && Number(divisorInput) <= 100;
  const divisor = Number(divisorInput);
  const remainderRows = validDivisor
    ? Array.from({ length: 100 }, (_, index) => ({ divisor: index + 1, remainder: divisor % (index + 1) }))
    : [];
  const divisorCount = remainderRows.filter((row) => row.remainder === 0).length;

  const updateMedical = (rowId: number, field: MedicalField, value: string) => {
    const numericValue = Number(value);
    setMedicalRecords((current) =>
      current.map((record) =>
        record.id === rowId ? { ...record, [field]: Number.isFinite(numericValue) ? numericValue : 0 } : record
      )
    );
  };

  const updateProduction = (rowIndex: number, field: ProductionField, value: string) => {
    setProductionRecords((current) =>
      current.map((record, index) => {
        if (index !== rowIndex) return record;
        if (field === 'name') return { ...record, name: value };
        const numericValue = Number(value);
        return { ...record, volume: Number.isFinite(numericValue) ? numericValue : 0 };
      })
    );
  };

  const massValues = medicalRecords.map((record) => record.mass).filter((value) => value > 0);
  const heightValues = medicalRecords.map((record) => record.height).filter((value) => value > 0);
  const maximumMass = massValues.length > 0 ? Math.max(...massValues) : null;
  const minimumMass = massValues.length > 0 ? Math.min(...massValues) : null;
  const maximumHeight = heightValues.length > 0 ? Math.max(...heightValues) : null;
  const minimumHeight = heightValues.length > 0 ? Math.min(...heightValues) : null;

  const threshold = Number(thresholdInput);
  const hasThreshold = Number.isFinite(threshold) && threshold >= 0;
  const overThresholdCount = hasThreshold
    ? productionRecords.filter((record) => record.volume > threshold).length
    : null;
  const kyivVolumes = productionRecords.filter((record) => record.name.toLocaleLowerCase('uk-UA').includes('київ')).map((record) => record.volume);
  const averageKyivVolume = kyivVolumes.length > 0 ? kyivVolumes.reduce((sum, value) => sum + value, 0) / kyivVolumes.length : null;

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero__eyebrow"><span className="hero__mark">02</span> Табличний процесор · практична робота</div>
        <div className="hero__content">
          <div>
            <h1>Використання<br /><em>вбудованих функцій</em></h1>
            <p className="hero__description">Інтерактивне виконання лабораторної роботи №2. Вводьте дані у таблиці та спостерігайте, як формули автоматично обчислюють результат.</p>
          </div>
          <div className="hero__meta">
            <span className="hero__meta-label">Мета роботи</span>
            <strong>Закріпити навички застосування функцій</strong>
            <span>у табличному процесорі</span>
          </div>
        </div>
      </header>

      <nav className="task-nav" aria-label="Завдання лабораторної роботи">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`task-nav__item ${activeTab === tab.id ? 'task-nav__item--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="task-nav__number">{tab.number}</span>
            <span><strong>{tab.title}</strong><small>Завдання {tab.number}</small></span>
          </button>
        ))}
      </nav>

      <section className="workspace">
        {activeTab === 'medical' && (
          <>
            <div className="section-heading">
              <div><span className="section-heading__kicker">Завдання 1</span><h2>Результати медичного огляду</h2></div>
              <p>Заповніть дані працівників — решта показників розраховується автоматично.</p>
            </div>
            <div className="formula-banner"><span className="formula-banner__label">Застосовані функції</span><code>IF</code><code>MAX</code><code>MIN</code><span className="formula-banner__hint">Індекс маси тіла = маса / зріст²</span></div>
            <div className="table-card">
              <div className="table-card__topline"><span>Дані підприємства</span><span className="table-card__hint">Редагуйте поля з блакитним фоном</span></div>
              <div className="table-scroll">
                <table className="data-table data-table--medical">
                  <thead><tr><th>Табельний<br />номер</th><th>Маса тіла,<br />кг</th><th>Зріст,<br />м</th><th>Індекс маси<br />тіла</th><th>Відхилення маси<br />тіла від норми</th><th>Частота<br />пульсу</th><th>Відхилення пульсу<br />від норми</th></tr></thead>
                  <tbody>
                    {medicalRecords.map((record) => {
                      const bmi = record.height > 0 && record.mass > 0 ? record.mass / record.height ** 2 : null;
                      const weightStatus = getWeightStatus(bmi);
                      const pulseStatus = getPulseStatus(record.pulse);
                      return <tr key={record.id}>
                        <td><input className="cell-input cell-input--id" aria-label="Табельний номер" value={record.employeeNumber} onChange={(event) => setMedicalRecords((current) => current.map((item) => item.id === record.id ? { ...item, employeeNumber: event.target.value } : item))} /></td>
                        <td><input className="cell-input" aria-label="Маса тіла" type="number" min="0" step="0.1" value={record.mass || ''} onChange={(event) => updateMedical(record.id, 'mass', event.target.value)} /></td>
                        <td><input className="cell-input" aria-label="Зріст" type="number" min="0" step="0.01" value={record.height || ''} onChange={(event) => updateMedical(record.id, 'height', event.target.value)} /></td>
                        <td className="calculated-cell">{bmi === null ? '—' : formatNumber(bmi, 2)}</td>
                        <td><span className={getStatusClass(weightStatus)}>{weightStatus}</span></td>
                        <td><input className="cell-input" aria-label="Частота пульсу" type="number" min="0" step="1" value={record.pulse || ''} onChange={(event) => updateMedical(record.id, 'pulse', event.target.value)} /></td>
                        <td><span className={getStatusClass(pulseStatus)}>{pulseStatus}</span></td>
                      </tr>;
                    })}
                  </tbody>
                  <tfoot><tr><th>Макс.</th><td className="summary-value">{maximumMass === null ? '—' : formatNumber(maximumMass)}</td><td className="summary-value">{maximumHeight === null ? '—' : formatNumber(maximumHeight, 2)}</td><td colSpan={4}></td></tr><tr><th>Мін.</th><td className="summary-value">{minimumMass === null ? '—' : formatNumber(minimumMass)}</td><td className="summary-value">{minimumHeight === null ? '—' : formatNumber(minimumHeight, 2)}</td><td colSpan={4}></td></tr></tfoot>
                </table>
              </div>
            </div>
            <div className="info-grid"><article className="info-card"><span className="info-card__icon">ƒx</span><div><h3>Індекс маси тіла</h3><p>Значення менше 18 — дуже мала маса, від 20 до 26 — норма, понад 31 — треба худнути.</p></div></article><article className="info-card"><span className="info-card__icon">IF</span><div><h3>Визначення пульсу</h3><p>Нормальний діапазон пульсу працівника — від 60 до 80 ударів за хвилину включно.</p></div></article></div>
          </>
        )}

        {activeTab === 'divisors' && (
          <>
            <div className="section-heading"><div><span className="section-heading__kicker">Завдання 2</span><h2>Кількість дільників числа</h2></div><p>Введіть ціле число від 1 до 100, щоб знайти кількість його дільників.</p></div>
            <div className="calculator-layout"><div className="input-card"><div className="input-card__label">Вхідні дані</div><label className="large-field"><span>Задане число <small>1—100</small></span><input type="number" min="1" max="100" step="1" value={divisorInput} onChange={(event) => setDivisorInput(event.target.value)} /></label>{!validDivisor && <p className="field-error">Введіть ціле число в діапазоні від 1 до 100.</p>}<div className="result-box"><span>Кількість дільників</span><strong>{validDivisor ? divisorCount : '—'}</strong><small>{validDivisor ? `Число ${divisor} ділиться без остачі на ${divisorCount} чисел` : 'Результат з’явиться після введення числа'}</small></div><div className="formula-note"><span>Формула</span><code>COUNTIF(B1:B100; 0)</code><p>Для кожного числа від 1 до 100 обчислюється остача функцією MOD.</p></div></div><div className="table-card divisor-card"><div className="table-card__topline"><span>Перевірка дільників</span><span className="table-card__hint">MOD({validDivisor ? divisor : 'a'}; n)</span></div><div className="table-scroll table-scroll--divisors"><table className="data-table data-table--compact"><thead><tr><th>№</th><th>Дільник</th><th>Остача</th><th>Результат</th></tr></thead><tbody>{Array.from({ length: 100 }, (_, index) => { const number = index + 1; const remainder = validDivisor ? divisor % number : null; return <tr key={number}><td>{number}</td><td>{number}</td><td className={remainder === 0 ? 'remainder remainder--zero' : 'remainder'}>{remainder === null ? '—' : remainder}</td><td>{remainder === 0 ? <span className="check-mark">Дільник</span> : '—'}</td></tr>; })}</tbody></table></div></div></div>
          </>
        )}

        {activeTab === 'production' && (
          <>
            <div className="section-heading"><div><span className="section-heading__kicker">Завдання 3</span><h2>Обсяги виробництва підприємств</h2></div><p>Знайдіть середній обсяг виробництва підприємств, у назві яких є слово «Київ».</p></div>
            <div className="formula-banner"><span className="formula-banner__label">Логіка обчислення</span><code>FIND</code><code>ISNUMBER</code><code>AVERAGE</code><code>COUNTIF</code><span className="formula-banner__hint">Пошук слова виконується автоматично</span></div>
            <div className="table-card"><div className="table-card__topline"><span>Відомості про підприємства</span><span className="table-card__hint">Редагуйте назву або обсяг</span></div><div className="table-scroll"><table className="data-table data-table--production"><thead><tr><th>Назва підприємства</th><th>Обсяг виробництва</th><th>FIND «Київ»</th><th>Вибраний обсяг</th></tr></thead><tbody>{productionRecords.map((record, index) => { const position = record.name.toLocaleLowerCase('uk-UA').indexOf('київ'); const isKyiv = position >= 0; return <tr key={`${record.name}-${index}`}><td><input className="cell-input cell-input--wide" aria-label="Назва підприємства" value={record.name} onChange={(event) => updateProduction(index, 'name', event.target.value)} /></td><td><input className="cell-input cell-input--money" aria-label="Обсяг виробництва" type="number" min="0" step="1000" value={record.volume || ''} onChange={(event) => updateProduction(index, 'volume', event.target.value)} /></td><td className={isKyiv ? 'find-result find-result--found' : 'find-result'}>{isKyiv ? position + 1 : '#ЗНАЧ!'}</td><td className="calculated-cell">{isKyiv ? formatMoney(record.volume) : '—'}</td></tr>; })}</tbody><tfoot><tr><th colSpan={3}>Середній обсяг київських підприємств</th><td className="average-result">{averageKyivVolume === null ? '—' : formatMoney(averageKyivVolume)}</td></tr></tfoot></table></div></div>
            <div className="threshold-card"><div><span className="section-heading__kicker">Додаткове обчислення</span><h3>Підприємства понад заданий обсяг</h3><p>Задайте поріг, щоб автоматично порахувати кількість підприємств.</p></div><label className="threshold-field"><span>Поріг, грн</span><input type="number" min="0" step="1000" value={thresholdInput} onChange={(event) => setThresholdInput(event.target.value)} /></label><div className="threshold-result"><strong>{overThresholdCount === null ? '—' : overThresholdCount}</strong><span>підприємств перевищують поріг</span></div></div>
          </>
        )}
      </section>
      <footer className="app-footer"><span>Лабораторна робота №2</span><span>Вбудовані функції · IF · MOD · FIND · AVERAGE · COUNTIF</span></footer>
    </main>
  );
}

export default App;
