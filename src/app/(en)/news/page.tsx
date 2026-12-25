import NewsPage from '@/app/_pages/NewsPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/news', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/news" locale="en" />
            <NewsPage />
        </>
    );
}
