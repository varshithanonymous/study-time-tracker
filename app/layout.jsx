import './globals.css';
export const metadata = { title: 'Study Time Tracker', description: 'Effortlessly manage your study time and boost productivity.' };
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}