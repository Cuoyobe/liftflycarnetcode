'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { type Locale, translations, type Translations } from '@/lib/i18n';
import { localPath } from '@/lib/paths';

interface LocaleContextType {
    locale: Locale;
    t: Translations;
    href: (path: string) => string;
}

const LocaleContext = createContext<LocaleContextType | null>(null);
const storageKey = 'aerolus-locale';

export function rememberLocale(locale: Locale) {
    try {
        localStorage.setItem(storageKey, locale);
    } catch {
        // Localized links also work if storage is disabled.
    }
}

export function LocaleProvider({ children, locale }: { children: ReactNode; locale: Locale }) {
    useEffect(() => {
        // Explicit Chinese URLs always render in Chinese. On the original URLs,
        // keep the existing language preference and first-visit region detection.
        if (locale === 'zh') return;
        const initial = window.location.href;
        let cancelled = false;
        async function chooseLanguage() {
            let selected: string | null;
            try {
                selected = localStorage.getItem(storageKey);
            } catch {
                return;
            }
            if (selected === 'en') return;
            if (selected !== 'zh') {
                try {
                    const response = await fetch('https://ipapi.co/json/', {
                        signal: AbortSignal.timeout(3000),
                    });
                    if (!response.ok) throw new Error('Geolocation unavailable');
                    const data = await response.json();
                    selected = ['CN', 'HK', 'MO', 'TW'].includes(data.country_code) ? 'zh' : 'en';
                } catch {
                    selected = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
                }
            }
            if (cancelled || window.location.href !== initial) return;
            rememberLocale(selected === 'zh' ? 'zh' : 'en');
            if (selected === 'zh') {
                const { pathname, search, hash } = window.location;
                window.location.replace(localPath(pathname, 'zh') + search + hash);
            }
        }
        const cancel = () => { cancelled = true; };
        document.addEventListener('input', cancel, { once: true });
        document.addEventListener('click', cancel, { once: true });
        void chooseLanguage();
        return () => {
            cancel();
            document.removeEventListener('input', cancel);
            document.removeEventListener('click', cancel);
        };
    }, [locale]);

    return (
        <LocaleContext.Provider value={{ locale, t: translations[locale], href: path => localPath(path, locale) }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale(): LocaleContextType {
    const context = useContext(LocaleContext);
    if (!context) throw new Error('useLocale must be used within a LocaleProvider');
    return context;
}
