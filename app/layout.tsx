import './globals.css';
import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
export const metadata: Metadata = { title: 'Hassan Alhaj | Software, AI and computer vision', description: 'Hassan Alhaj builds AI, computer vision and web applications.' };
export const viewport: Viewport = { viewportFit: 'cover' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}" }} /></head><body style={{ fontFamily: "'Instrument Sans', sans-serif", ['--serif' as string]: "'Cormorant Garamond', serif" }}>{children}</body></html>;
}
