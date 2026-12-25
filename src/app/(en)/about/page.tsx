import AboutPage from '@/app/_pages/AboutPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/about', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/about" locale="en" />
            <AboutPage />
        </>
    );
}
