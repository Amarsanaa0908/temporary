import { useRouter } from 'next/router';
import QRCode from 'qrcode.react';

export default function GenerateQR() {
  const router = useRouter();
  const { companyId } = router.query;

  if (!companyId) return <p>Loading...</p>;

  // Use ngrok URL instead of domain for local testing
  const deepLink = `https://1234abcd.ngrok.io/company/${companyId}`;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Scan this QR to open company details</h2>
      <QRCode value={deepLink} size={200} />
      <p>
        Deep Link: <a href={deepLink}>{deepLink}</a>
      </p>
    </div>
  );
}
