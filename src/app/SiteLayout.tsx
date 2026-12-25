import type { Locale } from '@/lib/i18n';
import localFont from 'next/font/local';
import './globals.css';
import { LocaleProvider } from '@/context/LocaleContext';
import { Navbar } from '@/components';
import { ThemeProvider } from '@/context/ThemeContext';

/** HarmonyOS Sans SC 中文字体 */
const harmonyOS = localFont({
    src: [
        {
            path: '../../public/font/HarmonyOS_Sans_SC_Regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../../public/font/HarmonyOS_Sans_SC_Bold.woff2',
            weight: '700',
            style: 'normal',
        },
    ],
    variable: '--font-harmony',
    display: 'swap',
});

/** Poppins 英文字体 */
const poppins = localFont({
    src: [
        {
            path: '../../public/font/Poppins-Regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../../public/font/Poppins-Bold.woff2',
            weight: '700',
            style: 'normal',
        },
    ],
    variable: '--font-poppins',
    display: 'swap',
});

export default function SiteLayout({
    children, locale,
}: {
    children: React.ReactNode;
    locale: Locale;
}): JSX.Element {
    return (
        <html lang={locale === 'zh' ? 'zh-CN' : 'en'} className={`${harmonyOS.variable} ${poppins.variable}`}>
            <body className="bg-deep-space min-h-screen antialiased">
                <noscript>
                    <style>{`[data-transition], main [style*="opacity:0"]:not(img) {opacity:1 !important;transform:none !important}`}</style>
                </noscript>
                <ThemeProvider>
                    <LocaleProvider locale={locale}>
                        <Navbar />
                        {children}
                    </LocaleProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
