import PreorderPage from '@/app/_pages/PreorderPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/preorder', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/preorder" locale="en" />
            <PreorderPage />
        </>
    );
}
