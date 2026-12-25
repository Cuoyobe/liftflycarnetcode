'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';

import { useLocale } from '@/context/LocaleContext';
import styles from './HomeGallery.module.css';

const assets = {
    'product-intro': ['feature-lightweight.png', 'feature-obstacle-avoidance.webp', 'feature-easy.webp'],

    csr: ['csr-green-flight.webp', 'csr-fire-drill.webp', 'csr-community-flight.webp'],
};

export function HomeGallery({ id }: { id: keyof typeof assets }) {
    const { t } = useLocale();
    const { data, categories, sectionLabel } = id === 'product-intro' ? t.productIntro : t[id];
    const responsibility = id === 'csr';
    const root = useRef<HTMLElement>(null);
    const touch = useRef([0, 0]);

    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({ index: 0, revision: 0 });
    const count = data.length;
    const active = position.index % count;
    function select(index: number) {
        setPosition(old => ({ index: (index + count) % count, revision: old.revision + 1 }));
    }

    useEffect(() => {
        const section = root.current!;
        let inView = false;
        const update = () => setVisible(inView && !document.hidden);
        let observer: IntersectionObserver;
        const resize = () => {
            
            observer?.disconnect();
            const inset = Math.floor(window.innerHeight * 0.49);
            observer = new IntersectionObserver(([entry]) => {
                inView = entry.isIntersecting;
                update();
            }, { rootMargin: '-' + inset + 'px 0px' });
            observer.observe(section);
        };
        resize();
        window.addEventListener('resize', resize);
        document.addEventListener('visibilitychange', update);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', resize);
            document.removeEventListener('visibilitychange', update);
        };
    }, []);

    useEffect(() => {
        if (!responsibility) return;
        const topics = root.current!.querySelector<HTMLElement>('.' + styles.topics)!;
        const measure = () => {
            const paragraphs = Array.from(topics.querySelectorAll('p'));
            const height = Math.max(...paragraphs.map(p => p.scrollHeight));
            const labels = Array.from(topics.querySelectorAll('h3')).reduce((sum,h) => sum + h.offsetHeight, 0);
            topics.style.minHeight = (labels + height + paragraphs.length + 1) + 'px';
        };
        measure();
        const observer = new ResizeObserver(measure);
        topics.querySelectorAll('h3').forEach(h => observer.observe(h));
        return () => observer.disconnect();
    }, [responsibility, data]);

    return (
        <section ref={root} id={id} className={styles.section} aria-label={sectionLabel}
            onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
            onTouchEnd={e => {
                const dx = e.changedTouches[0].clientX - touch.current[0];
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - touch.current[1]))
                    select(active + (dx < 0 ? 1 : -1));
            }}>
            <div className={styles.heading}>
                <h2>{sectionLabel}</h2>
                {!responsibility && <div className={styles.labels}>{categories.map((label,i) =>
                    <button key={label} aria-pressed={active === i} onClick={() => select(i)}>{label}</button>
                )}</div>}
            </div>
            {responsibility ? (
                <div className={styles.stories}>
                    <div className={styles.topics}>
                        {data.map((item,i) => (
                            <article key={i} data-open={active === i}>
                                <h3><button aria-expanded={active === i} aria-controls={'story-' + i}
                                    onClick={() => select(i)}>
                                    <small>{categories[i]}</small>{item.title}
                                </button></h3>
                                <div id={'story-' + i} aria-hidden={active !== i}><p>{item.description}</p></div>
                                {active === i && <i key={position.revision} className={styles.timer}
                                    style={{animationPlayState: visible ? 'running' : 'paused'}}
                                    onAnimationEnd={() => select(active + 1)}/>}
                            </article>
                        ))}
                    </div>
                    <div className={styles.scene}>
                        {assets.csr.map((photo, i) => (
                            <Image
                                key={photo}
                                fill
                                src={'/img/home/' + photo}
                                alt=""
                                sizes="(min-width:1440px) 716px, (min-width:900px) 50vw, (min-width:768px) 89vw, calc(100vw - 48px)"
                                className={photo === 'csr-community-flight.webp' ? 'object-[50%_78%]' : undefined}
                                style={{ opacity: active === i ? 1 : 0 }}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    <div className={styles.stack}>
                        {data.map((item,i) => (
                            <article key={i} aria-hidden={i !== active} className={styles.slide}>
                                <div className={styles.photo}>
                                    <Image
                                        src={'/img/home/' + assets[id][i]}
                                        alt=""
                                        fill
                                        sizes="(min-width:1440px) 758px, (min-width:1024px) 53vw, (min-width:768px) 89vw, calc(100vw - 48px)"
                                    />
                                </div>
                                <div className={styles.copy}>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className={styles.meter} key={position.revision} aria-hidden="true">
                        {data.map((_,i) => <span key={i}>
                            {i === active && <i style={{animationPlayState: visible ? 'running' : 'paused', animationDuration:'5.33s'}}
                                onAnimationEnd={() => select(active + 1)}/>}
                        </span>)}
                    </div>
                </>
            )}
            {responsibility && <button className="block mx-auto mt-8" aria-label={t.news.title}
                onClick={() => document.getElementById('news')?.scrollIntoView({behavior:'smooth'})}><ChevronDown/></button>}
        </section>
    );
}

