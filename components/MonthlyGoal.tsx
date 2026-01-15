'use client';

import { useState } from 'react';

interface MonthlyGoalProps {
  year: number;
  month: number;
}

export default function MonthlyGoal({ year, month }: MonthlyGoalProps) {
  const [goal, setGoal] = useState('');

  const monthNames = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {year}년 {monthNames[month]} 월간 목표
      </h2>
      <textarea
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="이번 달의 목표를 작성해주세요..."
        className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
      />
    </div>
  );
}
