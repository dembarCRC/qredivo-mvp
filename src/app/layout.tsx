import './globals.css';
import I18nextProviderWrapper from '../components/I18nextProvider';

export const metadata = {
  title: 'QREDIVO: Beat the vulture!',
  description: 'Turning everyday tax receipts into private credit history with ZK proofs. Mexico Feb 2026. $12M Seed @ $90M pre.',
};

export default function RootLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  return (
    <html lang="en">
      <body>
        <I18nextProviderWrapper>{children}</I18nextProviderWrapper>
      </body>
    </html>
  );
}
