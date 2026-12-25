'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Footer } from '@/components';
import { products, type Product, type AvailableProduct } from '@/data/products';
import { useLocale } from '@/context/LocaleContext';
import { cn } from '@/lib/cn';
import styles from './product.module.css';

export default function ProductPage(): JSX.Element {
    const [selectedProduct, setSelectedProduct] = useState(products[0]);
    const { locale } = useLocale();

    function selectSeries(product: Product) {
        if (product.id === selectedProduct.id) return;
        window.scrollTo({ top: 0, behavior: 'instant' });
        setSelectedProduct(product);
    }

    return (
        <main className={selectedProduct.status === 'coming-soon' ? 'bg-black' : 'bg-deep-space'}>
            {/* Product Selector (Sticky Top) */}
            <div className="fixed top-20 lg:top-24 left-0 right-0 z-40 flex justify-center pointer-events-none">
                <div role="group" aria-label={locale === 'zh' ? '产品系列' : 'Product series'}
                    className="pointer-events-auto bg-white/90 dark:bg-neutral-950/95 backdrop-blur-md border border-outline-border rounded-full p-1 flex gap-1 shadow-lg">
                    {products.map((product) => (
                        <button
                            key={product.id}
                            type="button"
                            aria-pressed={selectedProduct.id === product.id}
                            onClick={() => selectSeries(product)}
                            className={cn(
                                "px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm whitespace-nowrap font-medium transition-all duration-300",
                                selectedProduct.id === product.id
                                    ? "bg-soft-white text-deep-space shadow-lg"
                                    : "text-muted-gray hover:text-soft-white hover:bg-white/5"
                            )}
                        >
                            {locale === 'zh' ? product.name + ' 系列' : product.nameEn + ' Series'}
                        </button>
                    ))}
                </div>
            </div>

            {selectedProduct.status === 'coming-soon' ? (
                <section className="min-h-svh flex flex-col items-center justify-center bg-black text-white pt-32 lg:pt-36 pb-10">
                    <div className="relative w-full h-[min(56vw,60svh)]">
                        <Image
                            src={selectedProduct.image}
                            alt={locale === 'zh' ? '黑幕下的旅行者飞行器' : 'Traveler aircraft under a black cover'}
                            fill
                            unoptimized
                            loading="eager"
                            className="object-contain"
                        />
                    </div>
                    <h1 className={cn('text-center text-3xl md:text-5xl font-medium mt-4 md:mt-6',
                        locale === 'zh' ? 'tracking-[0.28em] pl-[0.28em]' : 'tracking-tight')}>
                        {locale === 'zh' ? '即将到来' : 'Coming Soon'}
                    </h1>
                </section>
            ) : (
                <ProductDetails selectedProduct={selectedProduct} />
            )}
        </main>
    );
}

function ProductDetails({ selectedProduct }: { selectedProduct: AvailableProduct }) {
    const { locale, href } = useLocale();
    return (
        <>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroPhoto}>
                    <Image
                        src={selectedProduct.image}
                        alt={locale === 'zh' ? '涡流-F1 飞越海岸' : 'Vortex-F1 flying along the coast'}
                        fill
                        sizes="100vw"
                        preload
                        className="object-cover"
                    />
                </div>

                <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-full">
                    <motion.h1
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="text-5xl md:text-[clamp(3.5rem,5.5vw,4.5rem)] leading-tight font-bold text-white mb-2 tracking-tight"
                    >
                        {locale === 'zh' ? selectedProduct.name : selectedProduct.nameEn}
                    </motion.h1>

                    <motion.p
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className={cn(styles.tagline, 'text-base md:text-lg text-white/95 leading-relaxed mb-7 text-balance')}
                    >
                        {locale === 'zh' ? selectedProduct.tagline : selectedProduct.taglineEn}
                    </motion.p>

                    <motion.p
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-5"
                    >
                        {locale === 'zh' ? selectedProduct.price : selectedProduct.priceEn}
                        {locale === 'zh' && selectedProduct.priceSuffix && (
                            <span className="ml-2 text-base md:text-lg font-medium">{selectedProduct.priceSuffix}</span>
                        )}
                    </motion.p>

                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex gap-4 mb-8"
                    >
                        <Link
                            href={href('/preorder')}
                            className="px-10 py-3 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-[#ff5f00] focus-visible:bg-[#ff5f00] transition-colors duration-200"
                        >
                            {locale === 'zh' ? '预订' : 'PREORDER'}
                        </Link>
                    </motion.div>

                    {/* Description Text List */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-2"
                    >
                        {(locale === 'zh' ? selectedProduct.highlights.zh : selectedProduct.highlights.en).map((text, i) => (
                            <p key={i} className="text-white/90 text-sm md:text-[15px] max-w-sm shadow-black drop-shadow-md break-words whitespace-normal">
                                {text}
                            </p>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section className="max-w-5xl mx-auto pt-20 px-6 md:px-12">
                <h2 className="text-3xl font-bold text-soft-white mb-5">
                    {locale === 'zh' ? '涡流-F1 是什么？' : 'What is the Vortex-F1?'}
                </h2>
                <p className="text-lg text-muted-gray leading-relaxed">
                    {selectedProduct.summary[locale]}
                </p>
            </section>

            {/* Features - Split Layouts */}
            <section className="py-24 space-y-24">
                {selectedProduct.features.map((feature, index) => (
                    <div key={index} className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
                        {/* Text Section */}
                        <div className={cn(
                            "order-2 md:order-1",
                            feature.alignment === 'right' ? "md:order-1" : "md:order-2"
                        )}>
                            <div className="bg-card-bg/60 backdrop-blur-md border border-outline-border p-8 md:p-12 rounded-[32px]">
                                <h2 className="text-3xl md:text-4xl font-bold text-soft-white mb-4">
                                    {locale === 'zh' ? feature.title : feature.titleEn}
                                </h2>
                                <p className="text-lg text-muted-gray leading-relaxed break-words whitespace-normal">
                                    {locale === 'zh' ? feature.description : feature.descriptionEn}
                                </p>
                            </div>
                        </div>

                        {/* Image Section */}
                        <div className={cn(
                            "group order-1 relative h-[400px] md:h-[600px] rounded-[32px] overflow-hidden shadow-2xl",
                            feature.imageFit === 'overhead' && 'flex items-center justify-center bg-white',
                            feature.alignment === 'right' ? "md:order-2" : "md:order-1"
                        )}>
                            <div className={feature.imageFit === 'overhead' ? styles.overhead : 'absolute inset-0 transition-transform duration-700 group-hover:scale-105'}>
                                <Image
                                    src={feature.image}
                                    alt={feature.imageAlt?.[locale] ?? (locale === 'zh' ? feature.title : feature.titleEn)}
                                    fill
                                    sizes="(min-width: 1280px) 568px, (min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            {feature.imageFit !== 'overhead' && <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />}
                        </div>
                    </div>
                ))}
            </section>

            {/* Product Gallery - 3 Full-Width Vertical Images */}
            <section aria-label={locale === 'zh' ? '飞行图集' : 'Flight gallery'}>
                {selectedProduct.gallery.map((photo) => (
                    <Image
                        key={photo.image}
                        src={photo.image}
                        alt={locale === 'zh' ? photo.alt : photo.altEn}
                        width={photo.width}
                        height={photo.height}
                        sizes="100vw"
                        className="block w-full h-auto"
                    />
                ))}
            </section>

            {/* Market Reviews */}
            <section className="py-24 bg-card-bg/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <h2 className="text-3xl font-bold text-center text-soft-white mb-16 tracking-wide">
                        {locale === 'zh' ? '行业评价' : 'Industry Reviews'}
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {[
                            {
                                zh: "这是传统通用航空降维新应用。依靠材料和能源发展，上下游协同推动新型出行方式。低空经济潜力巨大！",
                                en: "This isn't just an upgrade; it’s a generational leap for general aviation. By leveraging breakthroughs in material science and energy density, the industry is creating a synchronized ecosystem for a new era of mobility. The 'Low-Altitude Economy' is no longer a concept—it’s a massive, untapped market frontier."
                            },
                            {
                                zh: "超轻型eVTOL会给空中观景、景区直达等文旅项目带来新体验。串联景区资源，助力立体化旅游交通体系建设。",
                                en: "Ultralight eVTOLs are set to redefine experiential travel, offering everything from panoramic sightseeing to direct-to-resort transfers. By seamlessly connecting scenic landmarks, these aircraft are the cornerstone of a new 3D tourism infrastructure."
                            },
                            {
                                zh: "超轻型eVTOL就像是‘空中赛车’：部署快、机动性强、使用场景灵活。它能令驾驶者充满激情，未来可能会因此诞生新型的竞技运动形式。",
                                en: "Dubbed the 'Formula 1 of the skies,' the ultralight eVTOL combines rapid deployment with razor-sharp maneuverability. It’s a visceral, high-octane experience for pilots that could very well catalyze the birth of a new breed of competitive aerial sports."
                            }
                        ].map((review, i) => (
                            <div key={i} className="bg-card-bg/80 backdrop-blur-sm p-8 rounded-[24px] border border-outline-border hover:border-soft-white/20 transition-all hover:-translate-y-1">
                                <div className="mb-6 opacity-30">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-soft-white">
                                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                                    </svg>
                                </div>
                                <p className="text-soft-white leading-relaxed font-light text-base md:text-lg break-words">
                                    {locale === 'zh' ? review.zh : review.en}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technical Specs */}
            <section className="py-24 px-6 md:px-12">
                <div className="max-w-5xl mx-auto bg-deep-space rounded-[40px] border border-outline-border px-4 py-8 sm:p-8 lg:p-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-soft-white mb-16">
                        {locale === 'zh' ? '技术参数' : 'Technical Specifications'}
                    </h2>
                    <dl id="specifications" className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-4 lg:gap-x-8">
                        {selectedProduct.specs.map((spec, index) => (
                            <div key={index} className="text-center group">
                                <dt className="text-xs sm:text-sm uppercase tracking-wide sm:tracking-widest text-muted-gray mb-2 group-hover:text-soft-white transition-colors">
                                    {locale === 'zh' ? spec.label : spec.labelEn}
                                </dt>
                                <dd className="text-xl sm:text-2xl lg:text-3xl font-bold text-soft-white group-hover:text-accent transition-colors">
                                    {locale === 'zh' ? spec.value : spec.valueEn}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <Footer />
        </>
    );
}
