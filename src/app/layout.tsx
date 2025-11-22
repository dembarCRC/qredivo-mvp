import './globals.css';
import I18nextProviderWrapper from '../components/I18nextProvider';

export const metadata = {
  title: 'Beat the Vulture',
  description: 'Demo app'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <I18nextProviderWrapper>{children}</I18nextProviderWrapper>
      </body>
    </html>
  );
}