import HomePage from '@/app/_pages/HomePage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/', 'zh');

export default function Page() {
    return (
        <>
            <PageSchema path="/" locale="zh" />
            <HomePage />
        </>
    );
}
