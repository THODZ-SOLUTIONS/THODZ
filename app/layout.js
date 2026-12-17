import '../styles/fonts.css';
import '../styles/tokens.css';
import '../styles/base.css';

export const metadata = {
  title: 'THODZ',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
