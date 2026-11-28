import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Mi pequeño cajón · un rincón para quedarse', description: 'Palabras, canciones y pequeños recuerdos. Un blog personal con alma de diario.' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="es"><body>{children}</body></html>; }
