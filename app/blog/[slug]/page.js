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
import { getVdaPlotsLowToHigh } from '@/app/data/properties-data'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import VdaPlotSidebar from '@/app/components/VdaPlotSidebar'
import RelatedContent from '@/components/seo/RelatedContent'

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
    const vdaPlots = await getVdaPlotsLowToHigh()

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
            "name": post.author || "PropertyPass Verification Team"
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
        "dateModified": post.updated_at || post.created_at || "2026-09-05",
        "mainEntityOfPage": `https://propertypass.in/blog/${post.slug}`
    }

    const faqSchema = post.faqs ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": post.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
            }
        }))
    } : null

    const howToSchema = post.slug === 'how-to-verify-property-documents-varanasi' ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Verify Property Documents in Varanasi",
        "description": "Step-by-step checklist to verify Sale Deed, Khatauni, Encumbrance Certificate, VDA approval & RERA before buying property in Varanasi.",
        "step": [
            { "@type": "HowToStep", "name": "Start with the original Sale Deed", "text": "Verify registration number, book/volume number, and owner details on the original deed." },
            { "@type": "HowToStep", "name": "Verify Khatauni and Khasra on UP Bhulekh", "text": "Check upbhulekh.gov.in for registered owner name, land classification, and dispute remarks." },
            { "@type": "HowToStep", "name": "Get an Encumbrance Certificate (EC) from IGRSUP", "text": "Download Form 15/16 from igrsup.gov.in to confirm no active mortgages or liens." },
            { "@type": "HowToStep", "name": "Check VDA approval status", "text": "Cross-check layout approval number at vdavns.com or VDA office." },
            { "@type": "HowToStep", "name": "Check Section 143/80 conversion", "text": "Confirm SDM non-agricultural land-use conversion order." },
            { "@type": "HowToStep", "name": "Check UP RERA registration", "text": "Verify builder township registration on up-rera.in." },
            { "@type": "HowToStep", "name": "Confirm property tax is paid", "text": "Check municipal corporation and VDA tax receipts." },
            { "@type": "HowToStep", "name": "Trace the 12-30 year ownership chain", "text": "Trace Sub-Registrar archives for past ownership deeds." },
            { "@type": "HowToStep", "name": "Verify Aadhaar authentication rule", "text": "Ensure biometric Aadhaar authentication compliance (mandatory Feb 2026)." },
            { "@type": "HowToStep", "name": "Physical site visit & demarcation", "text": "Demarcate boundaries and survey physical possession." }
        ]
    } : null

    return (
        <div className="min-h-screen bg-white selection:bg-green-100 selection:text-green-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}
            {howToSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
                />
            )}
            <Header />

            {/* Reading Progress Indicator */}
            <ReadingProgressBar />

            <main className="pt-32 pb-20">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Main Article Content */}
                        <article className="lg:col-span-8">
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
                                <h1 className="text-3xl md:text-5xl lg:text-5xl font-extrabold text-gray-900 mb-8 tracking-tight leading-[1.15]">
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

                            {/* Related Articles Section */}
                            <RelatedContent currentSlug={post.slug} tags={post.tags} limitedTo={6} />
                        </article>

                        {/* VDA Plots Sidebar (Only VDA Plots, Sorted Low to High Price) */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-28">
                            <VdaPlotSidebar plots={vdaPlots} />
                        </aside>
                    </div>
                </div>
            </main>


            {/* Call to Action Section with Buyer Lead Form */}
            <section className="bg-slate-900 py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1 space-y-6 text-center lg:text-left">
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-4 py-1.5 font-bold uppercase tracking-wider text-xs">
                                Official PropertyPass Legal Desk
                            </Badge>
                            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                                Varanasi Mein Property Fraud Se Bacho. Legal Check Karwao!
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Token money ya advance pay karne se pehle hamari expert legal team se property documents (Khatauni, 30-year deed chain, VDA layout map approval, EC Form 15/16) verify karwayein.
                            </p>
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                                <a href="https://wa.me/918400565666?text=Hi%20PropertyPass%20Legal%20Desk,%20please%20verify%20my%20property%20documents." target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white font-bold h-14 px-8 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-green-900/30 transition-all">
                                    <MessageSquare className="h-5 w-5" /> WhatsApp Legal Desk (+91 8400565666)
                                </a>
                            </div>
                        </div>

                        {/* Interactive Lead Form */}
                        <div className="w-full lg:w-[420px] shrink-0">
                            <BuyerLeadForm localityName="Property Verification Desk" variant="compact" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
