import type { Locale } from './i18n';

export const origin = 'https://www.liftflycar.com';
export const pages = ['/', '/product', '/about', '/news', '/support', '/preorder', '/policy'] as const;
export type SitePath = typeof pages[number];

export function localPath(path: string, locale: Locale) {
    return locale === 'zh' ? '/zh' + (path === '/' ? '' : path) : path;
}

export function pageUrl(path: SitePath, locale: Locale) {
    return origin + localPath(path, locale);
}

export function languageLinks(path: SitePath) {
    return {
        en: pageUrl(path, 'en'),
        'zh-CN': pageUrl(path, 'zh'),
        'x-default': pageUrl(path, 'en'),
    };
}
