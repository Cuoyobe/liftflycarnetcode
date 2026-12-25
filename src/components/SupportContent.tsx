'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown, BookOpen, Search } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import type { KBArticle } from '@/lib/notion';
import { cn } from '@/lib/cn';


interface SupportContentProps {
    articles: KBArticle[];
}

function hasText(value: string) {
    return value.trim() !== '' && value.trim().toLowerCase() !== 'none';
}

function DocumentHelp({ zh }: { zh: boolean }) {
    return (
        <div className="rounded-lg border border-outline-border bg-card-bg p-6 text-muted-gray">
            <p>{zh ? '如需获取文档，请在邮件中注明文档名称和产品型号。'
                : 'To request a document, email us with the document name and your aircraft model.'}</p>
            <a className="mt-3 inline-block text-accent underline underline-offset-4" href="mailto:support@liftflycar.com">
                support@liftflycar.com
            </a>
        </div>
    );
}

/**
 * 支持页面内容组件 - 飞书知识库样式
 * 左侧目录树 + 右侧文档内容
 */
export function SupportContent({ articles }: SupportContentProps): JSX.Element {
    const { t, locale } = useLocale();
    const localized = useMemo(() => articles.filter(article => article.locale === locale), [articles, locale]);
    // Keep the published document list accessible when only one language is available.
    const effectiveArticles = localized.length ? localized : articles;

    const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
        effectiveArticles.length > 0 ? effectiveArticles[0].id : null
    );
    const [searchQuery, setSearchQuery] = useState('');
    const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());

    // 按分类分组并排序
    const categoryTree = useMemo(() => {
        const grouped: Record<string, KBArticle[]> = {};

        effectiveArticles.forEach(article => {
            if (!grouped[article.category]) {
                grouped[article.category] = [];
            }
            grouped[article.category].push(article);
        });

        // 对每个分类内的文章按 order 排序
        Object.keys(grouped).forEach(category => {
            grouped[category].sort((a, b) => a.order - b.order);
        });

        return grouped;
    }, [effectiveArticles]);

    // 搜索过滤
    const filteredTree = useMemo(() => {
        if (!searchQuery) return categoryTree;

        const filtered: Record<string, KBArticle[]> = {};
        Object.entries(categoryTree).forEach(([category, arts]) => {
            const matchedArticles = arts.filter(article =>
                article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (hasText(article.summary) && article.summary.toLowerCase().includes(searchQuery.toLowerCase()))
            );
            if (matchedArticles.length > 0) {
                filtered[category] = matchedArticles;
            }
        });

        return filtered;
    }, [categoryTree, searchQuery]);

    // 切换分类展开/折叠
    const toggleCategory = (category: string) => {
        const collapsed = new Set(collapsedCategories);
        if (collapsed.has(category)) {
            collapsed.delete(category);
        } else {
            collapsed.add(category);
        }
        setCollapsedCategories(collapsed);
    };

    // 选中的文章
    const selectedArticle = useMemo(() => {
        return effectiveArticles.find(a => a.id === selectedArticleId) ?? effectiveArticles[0] ?? null;
    }, [effectiveArticles, selectedArticleId]);
    const content = selectedArticle?.content.filter(block => hasText(block.text)) ?? [];

    return (
        <div className="flex h-screen pt-20 bg-deep-space">
            {/* 左侧导航栏 - 在移动端隐藏 */}
            <aside className="hidden md:flex md:w-80 border-r border-outline-border bg-card-bg flex-col">
                {/* 搜索框 */}
                <div className="p-4 border-b border-outline-border">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-gray" />
                        <input
                            type="text"
                            placeholder={t.nav.product === '产品' ? '搜索文档...' : 'Search docs...'}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-deep-space/50 border border-outline-border rounded text-soft-white placeholder:text-muted-gray text-sm focus:outline-none focus:border-accent transition-colors"
                        />
                    </div>
                </div>

                {/* 目录树 */}
                <nav className="flex-1 overflow-y-auto p-4">
                    {Object.entries(filteredTree).map(([category, categoryArticles]) => (
                        <div key={category} className="mb-4">
                            {/* 分类标题 */}
                            <button
                                onClick={() => toggleCategory(category)}
                                className="w-full flex items-center gap-2 px-2 py-1.5 text-soft-white hover:bg-accent/10 rounded transition-colors group"
                            >
                                {!collapsedCategories.has(category) ? (
                                    <ChevronDown className="w-4 h-4 text-muted-gray group-hover:text-soft-white transition-colors" />
                                ) : (
                                    <ChevronRight className="w-4 h-4 text-muted-gray group-hover:text-soft-white transition-colors" />
                                )}
                                <span className="text-sm font-semibold">{category}</span>
                                <span className="ml-auto text-xs text-muted-gray">
                                    {categoryArticles.length}
                                </span>
                            </button>

                            {/* 分类下的文章列表 */}
                            <AnimatePresence initial={false}>
                                {!collapsedCategories.has(category) && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="ml-6 mt-1 space-y-1">
                                            {categoryArticles.map((article) => (
                                                <button
                                                    key={article.id}
                                                    onClick={() => setSelectedArticleId(article.id)}
                                                    className={cn(
                                                        'w-full text-left px-3 py-2 rounded text-sm transition-all',
                                                        selectedArticle?.id === article.id
                                                            ? 'bg-accent/10 text-accent font-medium border-l-2 border-accent'
                                                            : 'text-muted-gray hover:text-soft-white hover:bg-white/5'
                                                    )}
                                                >
                                                    {article.title}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </nav>
            </aside>

            {/* 右侧内容区域 */}
            <main className="flex-1 overflow-y-auto">
                <header className="max-w-4xl mx-auto px-6 md:px-12 pt-8">
                    <h1 className="text-xl font-semibold text-soft-white">
                        {locale === 'zh' ? '领飞特产品支持与知识库' : 'Aerolus support and knowledge base'}
                    </h1>
                    {!localized.length && articles.length > 0 && (
                        <p className="mt-2 text-sm text-muted-gray">
                            {locale === 'zh' ? '当前文档按发布时的原文显示。' : 'Documents are shown in their original language.'}
                        </p>
                    )}
                </header>
                {effectiveArticles.length > 1 && (
                    <div className="md:hidden px-6 pt-4">
                        <select
                            className="w-full rounded border border-outline-border bg-deep-space p-3 text-soft-white"
                            aria-label={locale === 'zh' ? '选择支持文档' : 'Choose a support article'}
                            value={selectedArticle?.id ?? ''}
                            onChange={e => setSelectedArticleId(e.target.value)}
                        >
                            {effectiveArticles.map(article => (
                                <option value={article.id} key={article.id}>{article.title}</option>
                            ))}
                        </select>
                    </div>
                )}
                {selectedArticle ? (
                    <article className="max-w-4xl mx-auto px-6 md:px-12 py-8">
                        {/* 文章头部 */}
                        <div className="mb-8 pb-8 border-b border-outline-border">
                            <div className="flex items-center gap-2 text-sm text-muted-gray mb-4">
                                <BookOpen className="w-4 h-4" />
                                <span>{selectedArticle.category}</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl break-words font-bold text-soft-white mb-4">
                                {selectedArticle.title}
                            </h2>
                            {hasText(selectedArticle.summary) && (
                                <p className="text-muted-gray text-lg">{selectedArticle.summary}</p>
                            )}
                            <div className="mt-4 text-sm text-muted-gray">
                                {t.nav.product === '产品' ? '最后更新' : 'Last updated'}:{' '}
                                {new Date(selectedArticle.publishedAt).toLocaleDateString(
                                    t.nav.product === '产品' ? 'zh-CN' : 'en-US',
                                    { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }
                                )}
                            </div>
                        </div>

                        {/* Article Content */}
                        <div className="prose prose-invert max-w-none">
                            {content.length > 0 ? (
                                <div className="space-y-4">
                                    {content.map((block, index) => {
                                        switch (block.type) {
                                            case 'heading_1':
                                                return <h3 key={index} className="text-3xl font-bold text-soft-white mt-8 mb-4">{block.text}</h3>;
                                            case 'heading_2':
                                                return <h4 key={index} className="text-2xl font-bold text-soft-white mt-6 mb-3">{block.text}</h4>;
                                            case 'heading_3':
                                                return <h5 key={index} className="text-xl font-bold text-soft-white mt-4 mb-2">{block.text}</h5>;
                                            case 'bulleted_list_item':
                                                return (
                                                    <ul key={index} className="list-disc list-inside text-muted-gray ml-4">
                                                        <li>{block.text}</li>
                                                    </ul>
                                                );
                                            case 'numbered_list_item':
                                                return (
                                                    <ol key={index} className="list-decimal list-inside text-muted-gray ml-4">
                                                        <li>{block.text}</li>
                                                    </ol>
                                                );
                                            case 'quote':
                                                return (
                                                    <blockquote key={index} className="border-l-4 border-accent pl-4 py-2 italic text-muted-gray bg-white/5 rounded-r">
                                                        {block.text}
                                                    </blockquote>
                                                );
                                            default:
                                                return <p key={index} className="text-muted-gray leading-relaxed">{block.text}</p>;
                                        }
                                    })}
                                </div>
                            ) : (
                                <DocumentHelp zh={locale === 'zh'} />
                            )}
                        </div>
                    </article>
                ) : (
                    <div className="max-w-4xl mx-auto px-6 md:px-12 py-8">
                        <DocumentHelp zh={locale === 'zh'} />
                    </div>
                )}
            </main>
        </div>
    );
}
