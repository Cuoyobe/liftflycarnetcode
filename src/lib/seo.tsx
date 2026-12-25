import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { origin, languageLinks, pageUrl, type SitePath } from './paths';
import { vortexF1 } from '@/data/products';

type Copy = Record<SitePath, { en: [string, string]; zh: [string, string] }>;

const copy: Copy = {
    '/': {
        en: ['Aerolus | Vortex-F1 personal eVTOL', 'Meet the Aerolus Vortex-F1, an ultralight electric vertical takeoff and landing aircraft for recreational flight. Explore the aircraft, specifications and applications.'],
        zh: ['领飞特 Aerolus 官网｜涡流-F1 个人电动垂直起降飞行器', '了解领飞特涡流-F1（Vortex-F1）超轻型个人 eVTOL 的外观、飞行参数和应用场景，查看领飞特动态与预订方式。'],
    },
    '/product': {
        en: ['Vortex-F1 eVTOL specifications and photos | Aerolus', 'See the Vortex-F1 dimensions, flight time, maximum payload and speed. Explore the electric drive, carbon fiber frame, controls and flight gallery.'],
        zh: ['涡流-F1 个人 eVTOL 参数与实拍图｜领飞特 Aerolus', '查看涡流-F1 的尺寸、续航时间、最大载重和最大速度，了解电力驱动、碳纤维机身、操控方式和飞行实拍。'],
    },
    '/about': {
        en: ['About Aerolus | Personal aircraft research and development', 'Learn how the Aerolus team develops personal aircraft and explore its work in engineering, global service and market development.'],
        zh: ['关于领飞特｜个人飞行器研发与团队', '了解杭州领飞特科技有限公司的低空飞行器研发方向、团队理念及研发创新、全球服务和市场拓展等工作。'],
    },
    '/news': {
        en: ['Aerolus newsroom | Aircraft and company updates', 'Find Aerolus news, product updates and media coverage. Search the archive and follow links to the original reports.'],
        zh: ['新闻中心｜领飞特 Aerolus 产品动态与媒体报道', '查找领飞特的最新消息、产品进展和媒体报道，搜索历史资讯并前往原文。'],
    },
    '/support': {
        en: ['Aerolus support | Product knowledge base', 'Browse Aerolus support articles by topic, search the product knowledge base and read the available documentation.'],
        zh: ['产品支持与知识库｜领飞特 Aerolus', '按分类查阅领飞特产品支持文档，搜索知识库并阅读相关文章。'],
    },
    '/preorder': {
        en: ['Preorder the Vortex-F1 | Aerolus', 'Review the Aerolus preorder process, from submitting a request through order confirmation, production and delivery. Contact the team about your Vortex-F1.'],
        zh: ['预订涡流-F1｜领飞特 Aerolus 官方预订流程', '了解涡流-F1 的预订、订单确认、排产和交付流程，填写预订信息与领飞特团队取得联系。'],
    },
    '/policy': {
        en: ['Privacy and cookie policy | Aerolus', 'Read how the Aerolus website collects and uses information, how to manage cookies and how to contact the team about privacy.'],
        zh: ['隐私政策与 Cookie 使用说明｜领飞特 Aerolus', '了解领飞特网站如何收集与使用信息、如何管理 Cookie 设置，以及如何就隐私问题与我们联系。'],
    },
};

export function pageMetadata(path: SitePath, locale: Locale): Metadata {
    const [title, description] = copy[path][locale];
    const url = pageUrl(path, locale);
    const zh = locale === 'zh';
    const image = {
        url: origin + vortexF1.image, width: 2048, height: 1152,
        alt: zh ? '领飞特涡流-F1 飞越海岸' : 'Aerolus Vortex-F1 flying over the coast',
    };
    return {
        title, description,
        alternates: { canonical: url, languages: languageLinks(path) },
        openGraph: {
            type: 'website', siteName: 'Aerolus', title, description, url,
            locale: zh ? 'zh_CN' : 'en_US', alternateLocale: zh ? 'en_US' : 'zh_CN',
            images: [image],
        },
        twitter: { card: 'summary_large_image', title, description, images: [image] },
        robots: { index: true, follow: true, 'max-image-preview': 'large' },
    };
}

const orgId = origin + '/#organization';
const siteId = origin + '/#website';

export function PageSchema({ path, locale }: { path: SitePath; locale: Locale }) {
    const zh = locale === 'zh';
    const [name, description] = copy[path][locale];
    const url = pageUrl(path, locale);
    const id = url + '#webpage';
    const productId = origin + '/product#vortex-f1';
    const graph: Record<string, unknown>[] = [{
        '@type': path === '/about' ? 'AboutPage' : path === '/news' || path === '/support' ? 'CollectionPage' : 'WebPage',
        '@id': id, url, name, description,
        inLanguage: zh ? 'zh-CN' : 'en',
        isPartOf: { '@id': siteId },
        publisher: { '@id': orgId },
        mainEntity: path === '/product' ? { '@id': productId } : path === '/about' ? { '@id': orgId } : undefined,
        breadcrumb: path === '/' ? undefined : { '@id': url + '#breadcrumb' },
    }, {
        '@type': 'WebSite', '@id': siteId, url: origin + '/', name: 'Aerolus',
        alternateName: '领飞特', publisher: { '@id': orgId }, inLanguage: ['en', 'zh-CN'],
    }, {
        '@type': 'Organization', '@id': orgId, name: 'Aerolus', alternateName: '领飞特',
        legalName: '杭州领飞特科技有限公司', url: origin + '/',
        logo: origin + '/img/header.png', email: 'support@liftflycar.com',
        sameAs: ['https://x.com/Aerolus_', 'https://www.instagram.com/aerolus_lift/',
                 'https://space.bilibili.com/1486958597', 'https://weibo.com/u/7318659716'],
    }];
    if (path !== '/') {
        graph.push({
            '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: zh ? '首页' : 'Home', item: pageUrl('/', locale) },
                { '@type': 'ListItem', position: 2, name: name.split(/[|｜]/)[0].trim(), item: url },
            ],
        });
    }
    if (path === '/product') {
        graph.push({
            '@type': 'Product', '@id': productId, url, mainEntityOfPage: { '@id': id },
            name: zh ? vortexF1.name : vortexF1.nameEn, alternateName: zh ? vortexF1.nameEn : vortexF1.name,
            model: vortexF1.nameEn, brand: { '@id': orgId }, manufacturer: { '@id': orgId },
            description: vortexF1.summary[locale],
            image: [vortexF1.image, ...vortexF1.gallery.map(photo => photo.image)].map(image => origin + image),
            additionalProperty: vortexF1.specs.map(spec => ({
                '@type': 'PropertyValue', name: zh ? spec.label : spec.labelEn, value: zh ? spec.value : spec.valueEn,
            })),
        });
    }
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
