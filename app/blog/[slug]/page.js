import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Calendar, Clock, User, ArrowLeft, Share2,
    MessageSquare, ChevronRight, Bookmark, Facebook,
    Twitter, Linkedin, CheckCircle2, Shield
} from 'lucide-react'
import ReadingProgressBar from '@/components/blog/ReadingProgressBar'
import { getBlogPostBySlug, staticBlogPosts } from '@/app/data/blog-posts'

export const dynamic = 'force-static'
export const dynamicParams = true

export async function generateStaticParams() {
    return staticBlogPosts.map(post => ({
        slug: post.slug
    }))
}

export async function generateMetadata({ params }) {
    const slug = params?.slug || ''
    const post = await getBlogPostBySlug(slug)

    if (!post) {
        return {
            title: 'Article Not Found | PropertyPass',
            description: 'The requested property verification guide could not be found.'
        }
    }

    return {
        title: `${post.title} | PropertyPass Guide`,
        description: post.excerpt,
        keywords: post.tags || ['property verification', 'varanasi land', 'vda approved'],
        alternates: {
            canonical: `https://propertypass.in/blog/${post.slug}`
        },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            url: `https://propertypass.in/blog/${post.slug}`,
            siteName: 'PropertyPass India',
            locale: 'en_IN',
            type: 'article',
            images: [
                {
                    url: post.coverImage || 'https://propertypass.in/og-image.jpg',
                    width: 1200,
                    height: 630,
                    alt: post.title
                }
            ]
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt
        }
    }
}

export default async function BlogPostDetail({ params }) {
    const slug = params?.slug || ''
    const post = await getBlogPostBySlug(slug)

    if (!post) {
        notFound()
    }

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "description": post.excerpt,
        "image": post.coverImage || "https://propertypass.in/og-image.jpg",
        "author": {
            "@type": "Person",
            "name": post.author || "PropertyPass Team"
        },
        "publisher": {
            "@type": "Organization",
            "name": "PropertyPass",
            "url": "https://propertypass.in",
            "logo": {
                "@type": "ImageObject",
                "url": "https://propertypass.in/icon.png"
            }
        },
        "datePublished": post.published_at || post.created_at || "2026-02-01",
        "dateModified": post.updated_at || post.created_at || "2026-08-25",
        "mainEntityOfPage": `https://propertypass.in/blog/${post.slug}`
    }

    return (
        <div className="min-h-screen bg-white selection:bg-green-100 selection:text-green-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <Header />

            {/* Reading Progress Indicator */}
            <ReadingProgressBar />

            <main className="pt-32 pb-20">
                <article className="container mx-auto px-4 max-w-4xl">
                    {/* Breadcrumbs & Category */}
                    <div className="flex items-center gap-2 mb-8">
                        <Link
                            href="/blog"
                            className="inline-flex items-center text-gray-500 hover:text-green-600 transition-colors text-sm font-semibold"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Blog
                        </Link>
                        <span className="text-gray-300">•</span>
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-0">
                            {post.category || 'Guide'}
                        </Badge>
                    </div>

                    {/* Title and Metadata */}
                    <header className="mb-12">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-8 tracking-tight leading-[1.1]">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-green-600/20">
                                    PP
                                </div>
                                <div>
                                    <p className="text-gray-900 font-bold">{post.author || 'PropertyPass Team'}</p>
                                    <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {new Date(post.published_at || post.created_at || Date.now()).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            5 min read
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Featured Image */}
                    {post.coverImage && (
                        <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src={post.coverImage}
                                alt={post.title}
                                className="w-full h-auto max-h-[600px] object-cover"
                            />
                        </div>
                    )}

                    {/* Main Article Content rendered directly into HTML */}
                    <div
                        className="prose prose-lg md:prose-xl prose-green max-w-none prose-headings:text-gray-900 prose-headings:font-extrabold prose-p:text-gray-700 prose-p:leading-relaxed prose-img:rounded-3xl prose-a:text-green-600 prose-blockquote:border-green-500 prose-blockquote:bg-green-50/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-2xl prose-strong:text-gray-900"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Footer Tags */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="mt-16 pt-8 border-t border-gray-100">
                            <div className="flex flex-wrap gap-2 mb-10">
                                {post.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 border-0 px-4 py-1">
                                        #{tag}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Author Card */}
                    <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 my-12">
                        <div className="w-24 h-24 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-3xl shrink-0">
                            PP
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Written by {post.author || 'PropertyPass Team'}</h3>
                            <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                                Dedicated to making Varanasi real estate safer through rigorous verification and expert guidance.
                                Our legal team works to ensure you invest in verified plots only.
                            </p>
                        </div>
                    </div>
                </article>
            </main>

            {/* Call to Action Section */}
            <section className="bg-gray-900 py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-6 px-4 py-2">
                        Secure Your Investment
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight max-w-2xl mx-auto">
                        Ready to verify your plot in Varanasi?
                    </h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
                        Don't risk your hard-earned money. Join 500+ satisfied investors
                        who chose PropertyPass for 100% peace of mind.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/varanasi-property-verification" className="bg-green-600 hover:bg-green-700 h-16 px-10 text-lg font-bold rounded-2xl w-full sm:w-auto flex items-center justify-center text-white shadow-2xl">
                            Start Free Verification
                        </Link>
                        <a href="tel:+918400565666" className="h-16 px-10 text-lg font-bold rounded-2xl w-full sm:w-auto border border-gray-700 text-white hover:bg-white/5 flex items-center justify-center">
                            Talk to Legal Desk
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
