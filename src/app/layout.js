import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollMotion from './Components/ScrollMotion';
import './portfolio.css';

export const metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'Mohammed Abdelhadi Sellami | AI Engineer, PhD Researcher & Dev',
  description:
    'Artificial Intelligence Engineer at SONATRACH & PhD Researcher — 19 IEEE journals & conference works, federated learning, 31 AI/Web/UI/Desktop builds, and 31 curated Blender 3D renders.',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    title: 'Mohammed Abdelhadi Sellami | Your Vision, My Code',
    description:
      'AI Engineer at SONATRACH, PhD AI Researcher, 19 IEEE/international research works, and 31 AI, Web, UI/UX & Desktop builds.',
    images: [{ url: '/media/owl-footer.webp' }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060707',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Merriweather:ital,wght@0,700;0,900;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main id="top">{children}</main>
        <Footer />
        <ScrollMotion />
      </body>
    </html>
  );
}
