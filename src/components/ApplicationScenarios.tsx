'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import styles from './HomeGallery.module.css';

export function ApplicationScenarios() {
    const { t, locale } = useLocale();
    const rail = useRef<HTMLDivElement>(null);
    const direction = useRef(1);
    const [running, setRunning] = useState(false);
    const [step, setStep] = useState(0);
    const [edges, setEdges] = useState([true,false]);

    useEffect(() => {
        const el = rail.current!;
        let visible = false;
        let touching = false;
        let timer: ReturnType<typeof setTimeout>;
        const update = () => setRunning(visible && !document.hidden && !touching);
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        }, {rootMargin: '0px 0px -1px 0px', threshold: 0.45});
        observer.observe(el);
        const measure = () => {
            const start = el.scrollLeft < 2;
            const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
            setEdges([start,end]);
            if (start || end) direction.current = start ? 1 : -1;
        };
        const reset = () => {
            clearTimeout(timer);
            timer = setTimeout(() => { measure(); setStep(n => n+1); }, 100);
        };
        const hold = () => { touching = true; update(); };
        const release = () => { touching = false; update(); };
        measure();
        el.addEventListener('scroll', reset);
        el.addEventListener('pointerdown', hold);
        window.addEventListener('pointerup', release);
        window.addEventListener('pointercancel', release);
        window.addEventListener('resize', reset);
        document.addEventListener('visibilitychange', update);
        return () => {
            clearTimeout(timer);
            observer.disconnect();
            el.removeEventListener('scroll', reset);
            el.removeEventListener('pointerdown', hold);
            window.removeEventListener('pointerup', release);
            window.removeEventListener('pointercancel', release);
            window.removeEventListener('resize', reset);
            document.removeEventListener('visibilitychange', update);
        };
    }, []);

    const move = useCallback((dir: number) => {
        const el = rail.current!;
        const width = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
        const max = el.scrollWidth - el.clientWidth;
        const stops = Array.from(el.children, (_,i) => i * width).filter(x => x < max - 2);
        stops.push(max);
        const target = dir > 0 ? stops.find(x => x > el.scrollLeft + 2) : stops.reverse().find(x => x < el.scrollLeft - 2);
        direction.current = dir;
        if (target !== undefined) el.scrollTo({left:target, behavior:'smooth'});
        else direction.current = -dir;
        setStep(n => n+1);
    }, []);

    useEffect(() => {
        if (!running) return;
        const timer = window.setTimeout(() => move(direction.current), 6670);
        return () => window.clearTimeout(timer);
    }, [running, step, move]);

    return <section id="scenarios" className={styles.section}>
        <div className={styles.heading}>
            <h2>{t.scenarios.sectionLabel}</h2>
            <div className={styles.arrows}>
                {[-1,1].map((dir,i) => <button key={dir} disabled={edges[i]} onClick={() => move(dir)}
                    aria-label={locale === 'zh' ? (i ? '下一场景' : '上一场景') : (i ? 'Next scenario' : 'Previous scenario')}>
                    {i ? <ChevronRight size={20}/> : <ChevronLeft size={20}/>}
                </button>)}
            </div>
        </div>
        <div className={styles.rail} ref={rail} tabIndex={0} aria-label={t.scenarios.sectionLabel}>
            {t.scenarios.data.map(item => <article key={item.id}>
                <div className={styles.photo}>
                    <Image fill src={`/img/home/scenario-${item.id}.webp`} alt="" sizes="(max-width:768px) 85vw, 420px"/>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
            </article>)}
        </div>
    </section>;
}
