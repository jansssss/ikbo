import './globals.css';
import { Header, Footer } from '../components/SiteChrome';
import { season } from '../lib/data.mjs';

const SITE = process.env.SITE_URL || season.siteUrl;

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: '직관캘린더 | 응원팀 KBO 경기 일정을 내 휴대폰 캘린더로',
    template: '%s | 직관캘린더',
  },
  description:
    '응원팀을 고르면 2027 KBO 정규시즌 경기 일정이 아이폰·갤럭시 캘린더에 들어가요. 일정이 바뀌면 캘린더도 자동으로 바뀝니다. 비공식 팬 서비스.',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '직관캘린더',
    title: '직관캘린더 | 응원팀 경기를 내 캘린더에',
    description: '팀만 고르면 2027 시즌 일정이 휴대폰 캘린더에. 3월 20일 개막.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: '직관캘린더' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#eef1ff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
