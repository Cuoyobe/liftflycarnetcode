import ProductPage from '@/app/_pages/ProductPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/product', 'en');

export default function Page() {
    return (
        <>
            <PageSchema path="/product" locale="en" />
            <ProductPage />
        </>
    );
}
