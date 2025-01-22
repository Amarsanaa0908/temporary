import { Slide, ToastContainer } from 'react-toastify';
import { LoadBox } from '@/ui';
import { BaseProvider } from '@/context/BaseContext';
import { MainProvider } from '@/context/MainContext';
import { AlertProvider } from '@/context/AlertContext';
import MiddlewareStatus from '@/lib/MiddlewareStatus';

import '../styles/main.css';

export const metadata = {
  description: 'Timex | Цаг захиалгын платформ',
  title: {
    default: 'Timex',
    template: 'Timex | %s',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <head>
        <link
          rel='preconnect'
          href='https://fonts.googleapis.com'
        />
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossOrigin='true'
        />
        <link
          href='https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..900&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap'
          rel='stylesheet'
        />
      </head>

      <body>
        <AlertProvider>
          <BaseProvider>
            <MainProvider>
              <LoadBox />
              <ToastContainer
                style={{ zIndex: 'var(--notif-z-index)' }}
                position='top-right'
                autoClose={2000}
                transition={Slide}
                hideProgressBar
              />

              <MiddlewareStatus>{children}</MiddlewareStatus>
            </MainProvider>
          </BaseProvider>
        </AlertProvider>
      </body>
    </html>
  );
}
