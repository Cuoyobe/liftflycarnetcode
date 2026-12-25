'use client';

import Image from 'next/image';
import { flightMetrics } from '@/data/products';
import { useLocale } from '@/context/LocaleContext';
import { HomeGallery } from './HomeGallery';
import styles from './ProductIntro.module.css';

export function ProductIntro() {
    const { t, locale } = useLocale();
    const specs = t.flightSpecs;
    const metrics = [
        { ...specs.flightTime, value: flightMetrics.flightTime },
        { ...specs.maxPayload, value: flightMetrics.maxPayload },
        { ...specs.maxSpeed, value: flightMetrics.maxSpeed },
    ];

    return (
        <>
            <section id="flight-specs" className={styles.specs} aria-label={specs.sectionLabel} lang={locale}>
                <div className={styles.frame}>
                    <Image
                        src="/img/home/vortex-f1-front.webp"
                        alt={specs.imageAlt}
                        width={2048}
                        height={1152}
                        sizes="(min-width: 2048px) 2048px, 100vw"
                        loading="lazy"
                        className={styles.aircraft}
                    />
                    <dl className={styles.metrics}>
                        {metrics.map(({ label, value, unit }) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}<span>{unit}</span></dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
            <HomeGallery id="product-intro" />
        </>
    );
}
