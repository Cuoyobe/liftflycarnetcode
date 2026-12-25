import SupportPage from '@/app/_pages/SupportPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/support', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/support" locale="en" />
            <SupportPage />
        </>
    );
}
