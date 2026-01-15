'use client';

import { useState, useEffect } from 'react';
import CurrentDateInfo from '@/components/CurrentDateInfo';
import DateNavigation from '@/components/DateNavigation';
import MonthlyGoal from '@/components/MonthlyGoal';
import WeeklyGoals from '@/components/WeeklyGoals';
import { getMonthWeeks, WeekInfo } from '@/lib/dateUtils';

export default function Home() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [weeks, setWeeks] = useState<WeekInfo[]>([]);

  useEffect(() => {
    const monthWeeks = getMonthWeeks(year, month);
    setWeeks(monthWeeks);
  }, [year, month]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <CurrentDateInfo />
        <DateNavigation
          year={year}
          month={month}
          onYearChange={setYear}
          onMonthChange={setMonth}
        />
        <MonthlyGoal year={year} month={month} />
        <WeeklyGoals weeks={weeks} />
      </div>
    </main>
  );
}
