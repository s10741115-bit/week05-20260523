import React from 'react';

export const metadata = {
  title: '👑 小蜜蜂排行榜 👾',
  description: 'Defend the Hive!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#05050c' }}>
        {children}
      </body>
    </html>
  );
}
