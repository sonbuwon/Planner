'use client';

import { getMonthName, getMinYear, getMaxYear } from '@/lib/dateUtils';

interface DateNavigationProps {
  year: number;
  month: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
}

export default function DateNavigation({
  year,
  month,
  onYearChange,
  onMonthChange,
}: DateNavigationProps) {
  const minYear = getMinYear();
  const maxYear = getMaxYear();

  const handlePrevMonth = () => {
    if (month === 0) {
      if (year > minYear) {
        onYearChange(year - 1);
        onMonthChange(11);
      }
    } else {
      onMonthChange(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      if (year < maxYear) {
        onYearChange(year + 1);
        onMonthChange(0);
      }
    } else {
      onMonthChange(month + 1);
    }
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onYearChange(parseInt(e.target.value));
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onMonthChange(parseInt(e.target.value));
  };

  const years = Array.from(
    { length: maxYear - minYear + 1 },
    (_, i) => minYear + i
  );

  const months = Array.from({ length: 12 }, (_, i) => i);

  const isPrevDisabled = year === minYear && month === 0;
  const isNextDisabled = year === maxYear && month === 11;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevMonth}
          disabled={isPrevDisabled}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          ← 이전 달
        </button>

        <div className="flex gap-4 items-center">
          <select
            value={year}
            onChange={handleYearChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}년
              </option>
            ))}
          </select>

          <select
            value={month}
            onChange={handleMonthChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {getMonthName(m)}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleNextMonth}
          disabled={isNextDisabled}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          다음 달 →
        </button>
      </div>
    </div>
  );
}
