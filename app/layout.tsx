import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Iqra - AI Call Assistant',
  description: 'Intelligent AI call-handling assistant for Syed Eman Ali Shah',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
