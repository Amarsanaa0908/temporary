import { Slide, ToastContainer } from 'react-toastify';
import { LoadBox } from '@/ui';
import { BaseProvider } from '@/context/BaseContext';
import { MainProvider } from '@/context/MainContext';
import MiddlewareStatus from '@/lib/MiddlewareStatus';

import '../styles/main.css';

const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

// export const metadata = {
//   description: 'Timex | Цаг захиалгын платформ',
//   title: {
//     default: 'Timex',
//     template: 'Timex | %s',
//   },
//   icons: {
//     icon: '/favicon.ico',
//   },
// };

export const metadata = {
  title: {
    default: 'Timex',
    template: 'Timex | %s',
  },
  description: 'Timex | Цаг захиалгын платформ',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Timex | Цаг захиалгын платформ',
    description: 'Цаг захиалгын платформ - Timex',
    url: DOMAIN,
    type: 'website',
    images: [
      {
        url: `${DOMAIN}/favicon.ico`,
        width: 1200,
        height: 630,
        alt: 'Timex Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Timex | Цаг захиалгын платформ',
    description: 'Цаг захиалгын платформ - Timex',
    images: [`${DOMAIN}/favicon.ico`],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <head>
        <meta
          property='og:title'
          content={metadata.openGraph.title}
        />
        <meta
          property='og:description'
          content={metadata.openGraph.description}
        />
        <meta
          property='og:url'
          content={metadata.openGraph.url}
        />
        <meta
          property='og:type'
          content={metadata.openGraph.type}
        />
        <meta
          property='og:image'
          content={metadata.openGraph.images[0].url}
        />
        <meta
          property='og:image:width'
          content={metadata.openGraph.images[0].width}
        />
        <meta
          property='og:image:height'
          content={metadata.openGraph.images[0].height}
        />

        <meta
          name='twitter:card'
          content={metadata.twitter.card}
        />
        <meta
          name='twitter:title'
          content={metadata.twitter.title}
        />
        <meta
          name='twitter:description'
          content={metadata.twitter.description}
        />
        <meta
          name='twitter:image'
          content={metadata.twitter.images[0]}
        />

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
        <div id='timex_modal'></div>
      </body>
    </html>
  );
}
