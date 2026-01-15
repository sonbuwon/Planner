'use client';

import { useState } from 'react';
import { WeekInfo } from '@/lib/dateUtils';

interface WeeklyGoalsProps {
  weeks: WeekInfo[];
}

export default function WeeklyGoals({ weeks }: WeeklyGoalsProps) {
  const [weekGoals, setWeekGoals] = useState<{ [key: number]: string }>({});

  const handleGoalChange = (weekNumber: number, value: string) => {
    setWeekGoals(prev => ({
      ...prev,
      [weekNumber]: value
    }));
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">주간 목표</h2>
      {weeks.map((week) => (
        <div
          key={week.weekNumber}
          className="bg-white rounded-lg shadow-md p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800">
              {week.weekNumber}주차
            </h3>
            <span className="text-sm text-gray-500">
              {week.dateRange}
            </span>
          </div>
          <textarea
            value={weekGoals[week.weekNumber] || ''}
            onChange={(e) => handleGoalChange(week.weekNumber, e.target.value)}
            placeholder={`${week.weekNumber}주차 목표를 작성해주세요...`}
            className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>
      ))}
    </div>
  );
}
