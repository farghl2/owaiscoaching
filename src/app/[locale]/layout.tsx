import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { Inter, Oswald, Cairo } from "next/font/google";


import "../globals.css";
import ReactQueryProvider from '../../lib/providers/ReactQueryProvider';
import { Directions, Languages } from '@/src/shared/constans/enums';

const SITE_URL = 'https://www.owais1.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === Languages.ARABIC;

  const title = isArabic
    ? 'عويس كوتشينج | تدريب أونلاين وبرامج تغذية وتمرين مخصصة مع كابتن أحمد ياسر'
    : 'Owais Coaching | Online Personal Training & Custom Nutrition with Capt. Ahmed Yasser';

  const description = isArabic
    ? 'ابدأ رحلة التغيير مع كابتن أحمد ياسر (عويس كوتشينج). برامج تدريب أونلاين مخصصة، أنظمة غذائية للتضخيم والتنشيف، استشارات مكملات جيم، متابعة يومية، وبرامج تمارين جاهزة لتحقيق أفضل نتائج بأمان.'
    : 'Transform your physique and health with Capt. Ahmed Yasser (Owais Coaching). Personalized online coaching, bulking and cutting diet plans, gym supplement guidance, daily 1-on-1 follow-up, and ready workout programs.';

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: isArabic ? '%s | عويس كوتشينج' : '%s | Owais Coaching',
    },
    description,
    keywords: isArabic
      ? [
          'عويس كوتشينج',
          'كوتش عويس',
          'كابتن أحمد ياسر',
          'تدريب أونلاين',
          'كوتش أونلاين',
          'مدرب شخصي أونلاين',
          'مكملات جيم',
          'مكملات غذائية للجيم',
          'بروتين ومكملات',
          'جدول تمارين جيم',
          'برامج تمارين جاهزة',
          'جدول تمارين بوش بول ليج',
          'جدول تمارين أبر لور',
          'جدول تمارين أرنولد',
          'نظام غذائي للتضخيم',
          'نظام غذائي للتنشيف',
          'تضخيم عضلات',
          'تنشيف وحرق دهون',
          'كمال أجسام',
          'فيتنس',
          'تمارين مقاومة',
          'تأهيل إصابات الملاعب',
          'علاج طبيعي للرياضيين',
          'زيادة الوزن',
          'خسارة الوزن',
        ]
      : [
          'Owais Coaching',
          'Capt Ahmed Yasser',
          'online fitness coaching',
          'online personal trainer',
          'gym supplements',
          'gym workout plan',
          'push pull legs program',
          'upper lower split',
          'Arnold split',
          'custom diet plan',
          'bulking meal plan',
          'cutting fat loss plan',
          'bodybuilding coaching Egypt',
          'injury rehabilitation training',
          'body transformation',
          'ready workout programs',
          'strength and conditioning',
        ],
    authors: [{ name: 'Owais Coaching - Ahmed Yasser', url: SITE_URL }],
    creator: 'Owais Coaching',
    publisher: 'Owais Coaching',
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        ar: `${SITE_URL}/ar`,
        en: `${SITE_URL}/en`,
        'x-default': `${SITE_URL}/ar`,
      },
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/${locale}`,
      siteName: 'Owais Coaching',
      locale: isArabic ? 'ar_EG' : 'en_US',
      alternateLocale: isArabic ? ['en_US'] : ['ar_EG'],
      title,
      description,
      images: [
        {
          url: '/hero-bg.png',
          width: 1200,
          height: 630,
          alt: isArabic ? 'عويس كوتشينج - تدريب أونلاين' : 'Owais Coaching - Online Coaching',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/hero-bg.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: '/favicon.ico',
      apple: '/logooo.png',
    },
  };
}


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const isArabic = locale === Languages.ARABIC;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: isArabic ? 'عويس كوتشينج - كابتن أحمد ياسر' : 'Owais Coaching - Capt. Ahmed Yasser',
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/logooo.png`,
    image: `${SITE_URL}/hero-bg.png`,
    sameAs: [
      'https://www.instagram.com/owais_coaching',
      'https://www.youtube.com/@ahmedyasser133',
      'https://www.tiktok.com/@ahmedyaaserr1',
    ],
  };

  return (
    <html lang={locale} className="dark scroll-smooth" dir={isArabic ? Directions.RTL : Directions.LTR}>
      <body className={`${isArabic ? `${cairo.variable} ${cairo.className}` : `${inter.variable} ${oswald.variable}`} antialiased bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <ReactQueryProvider>
            <NuqsAdapter>
              {children}
            </NuqsAdapter>
          </ReactQueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
