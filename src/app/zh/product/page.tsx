import ProductPage from '@/app/_pages/ProductPage';
import { PageSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/product', 'zh');

export default function Page() {
    return (
        <>
            <PageSchema path="/product" locale="zh" />
            <ProductPage />
        </>
    );
}
