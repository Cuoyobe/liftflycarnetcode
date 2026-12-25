import PreorderPage from '@/app/_pages/PreorderPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/preorder', 'zh');

export default function Page() {
    return (
        <>
            <PageSchema path="/preorder" locale="zh" />
            <PreorderPage />
        </>
    );
}
