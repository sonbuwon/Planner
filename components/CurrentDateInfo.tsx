'use client';

import { useEffect, useState } from 'react';
import { getCurrentDateInfo } from '@/lib/dateUtils';

export default function CurrentDateInfo() {
  const [dateInfo, setDateInfo] = useState<string>('');

  useEffect(() => {
    const info = getCurrentDateInfo();
    setDateInfo(info.fullText);
  }, []);

  if (!dateInfo) return null;

  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6 mb-6">
      <h1 className="text-3xl font-bold text-center">{dateInfo}</h1>
    </div>
  );
}
