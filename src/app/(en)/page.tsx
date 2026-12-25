import HomePage from '@/app/_pages/HomePage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/" locale="en" />
            <HomePage />
        </>
    );
}
