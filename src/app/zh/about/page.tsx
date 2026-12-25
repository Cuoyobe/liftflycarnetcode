import AboutPage from '@/app/_pages/AboutPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/about', 'zh');

export default function Page() {
    return (
        <>
            <PageSchema path="/about" locale="zh" />
            <AboutPage />
        </>
    );
}
