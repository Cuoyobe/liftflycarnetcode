import PolicyPage from '@/app/_pages/PolicyPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/policy', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/policy" locale="en" />
            <PolicyPage />
        </>
    );
}
