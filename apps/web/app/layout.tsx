import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CyberMentor AI', description: 'Learn cybersecurity safely, one concept at a time.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
