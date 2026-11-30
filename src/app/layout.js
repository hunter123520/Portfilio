import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollMotion from './Components/ScrollMotion';
import LogoLoaderOverlay from './Components/LogoLoaderOverlay';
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Merriweather:ital,wght@0,700;0,900;1,700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var isReload=n&&n.type==='reload';var sameOrigin=document.referrer&&new URL(document.referrer).origin===location.origin;if(!isReload&&sameOrigin&&sessionStorage.getItem('s_owl_loaded')){document.documentElement.classList.add('skip-preloader');}sessionStorage.setItem('s_owl_loaded','1');}catch(e){}",
          }}
        />
      </head>
      <body>
        <LogoLoaderOverlay />
        <Header />
        <main id="top">{children}</main>
        <Footer />
        <ScrollMotion />
      </body>
    </html>
  );
}
