import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Life Plan',
  description: '월간 및 주간 목표를 관리하는 앱',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
