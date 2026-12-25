import type { MetadataRoute } from 'next';
import { languageLinks, pageUrl, pages } from '@/lib/paths';

export default function sitemap(): MetadataRoute.Sitemap {
    return pages.flatMap(path => (['en', 'zh'] as const).map(locale => ({
        url: pageUrl(path, locale),
        alternates: { languages: languageLinks(path) },
    })));
}
