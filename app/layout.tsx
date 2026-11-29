import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coy — Discovery',
  description: 'Double-blind dating discovery where privacy is paramount.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-white min-h-screen flex justify-center items-center">
        <div className="w-full max-w-md h-screen max-h-[920px] bg-neutral-900 shadow-2xl relative flex flex-col overflow-hidden sm:rounded-3xl sm:border sm:border-neutral-800">
          {children}
        </div>
      </body>
    </html>
  );
}
