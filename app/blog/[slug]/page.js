'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Calendar, Clock, User, ArrowLeft, Share2,
    MessageSquare, ChevronRight, Bookmark, Facebook,
    Twitter, Linkedin, CheckCircle2, Shield
} from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import RelatedContent from '@/components/seo/RelatedContent'
import ReversePillarLink from '@/components/seo/ReversePillarLink'
import { injectContextualLinks } from '@/utils/seo/contextualInjector'

export default function BlogPostDetail() {
    const { slug } = useParams()
    const router = useRouter()
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        fetchPost()

        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight
            const currentScroll = window.scrollY
            setScrollProgress((currentScroll / totalScroll) * 100)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [slug])

    const fetchPost = async () => {
        try {
            const res = await fetch(`/api/blog/posts/${slug}`)
            if (res.ok) {
                const data = await res.json()
                setPost(data.post)
            } else {
                // Redirect to blog if post not found
                // router.push('/blog')
            }
        } catch (err) {
            console.error('Failed to fetch post:', err)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-white">
                <Header />
                <div className="container mx-auto px-4 pt-32 pb-20 max-w-4xl">
                    <Skeleton className="h-4 w-24 mb-6" />
                    <Skeleton className="h-12 w-full mb-8" />
                    <div className="flex gap-4 mb-12">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-24" />
                        </div>
                    </div>
                    <Skeleton className="h-[400px] w-full rounded-2xl mb-12" />
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    if (!post) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
                <h1 className="text-2xl font-bold mb-4">Post not found</h1>
                <Button onClick={() => router.push('/blog')}>Back to Blog</Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white selection:bg-green-100 selection:text-green-900">
            <Header />

            {/* Reading Progress Bar */}
            <div className="fixed top-20 left-0 w-full h-1 z-50 pointer-events-none">
                <div
                    className="h-full bg-green-500 transition-all duration-150 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                ></div>
            </div>

            <main className="pt-32 pb-20">
                <article className="container mx-auto px-4 max-w-4xl">
                    {/* Breadcrumbs & Category */}
                    <div className="flex items-center gap-2 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500 hover:text-green-600 transition-colors p-0 h-auto"
                            onClick={() => router.push('/blog')}
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Blog
                        </Button>
                        <span className="text-gray-300">•</span>
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-0">
                            {post.category}
                        </Badge>
                    </div>

                    {/* Title and Metadata */}
                    <header className="mb-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-8 tracking-tight leading-[1.1]">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-green-600/20">
                                    PP
                                </div>
                                <div>
                                    <p className="text-gray-900 font-bold">{post.author}</p>
                                    <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {new Date(post.published_at || post.created_at).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            7 min read
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-gray-100 hover:bg-gray-50">
                                    <Share2 className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-gray-100 hover:bg-gray-50">
                                    <Bookmark className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </header>

                    {/* Featured Image */}
                    <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-1000 delay-200">
                        <img
                            src={post.coverImage || `https://images.pexels.com/photos/8469930/pexels-photo-8469930.jpeg`}
                            alt={post.title}
                            className="w-full h-auto max-h-[600px] object-cover"
                        />
                    </div>

                    {/* Social Sidebar (Desktop) */}
                    <div className="relative">
                        <div className="hidden lg:flex flex-col gap-4 absolute -left-20 top-0">
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-blue-50 hover:text-blue-600">
                                <Twitter className="w-5 h-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-blue-100 hover:text-blue-700">
                                <Facebook className="w-5 h-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-blue-50 hover:text-blue-600">
                                <Linkedin className="w-5 h-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-gray-100">
                                <MessageSquare className="w-5 h-5" />
                            </Button>
                        </div>

                        {/* Content Content Content */}
                        <div
                            className="prose prose-lg md:prose-xl prose-green max-w-none prose-headings:text-gray-900 prose-headings:font-extrabold prose-p:text-gray-700 prose-p:leading-relaxed prose-img:rounded-3xl prose-a:text-green-600 prose-blockquote:border-green-500 prose-blockquote:bg-green-50/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-2xl prose-strong:text-gray-900"
                            dangerouslySetInnerHTML={{ __html: injectContextualLinks(post.content, 12, `/blog/${post.slug}`) }}
                        />

                        {/* Automated SEO Reverse Pillar */}
                        <ReversePillarLink type="blog" />

                        {/* Dynamic Related Content */}
                        <RelatedContent 
                            currentSlug={post.slug} 
                            tags={post.tags}
                            limitedTo={3} 
                        />
                    </div>

                    {/* Footer Metrics & Tags */}
                    <div className="mt-16 pt-8 border-t border-gray-100">
                        <div className="flex flex-wrap gap-2 mb-10">
                            {post.tags?.map(tag => (
                                <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200 border-0 px-4 py-1">
                                    #{tag}
                                </Badge>
                            ))}
                        </div>

                        {/* Author Card */}
                        <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 mb-16">
                            <div className="w-24 h-24 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-3xl shrink-0">
                                PP
                            </div>
                            <div className="text-center md:text-left">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Written by PropertyPass Team</h3>
                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    Dedicated to making Varanasi real estate safer through rigorous verification and expert guidance.
                                    Our team of legal and field experts work around the clock to ensure you invest in verified plots only.
                                </p>
                                <div className="flex items-center justify-center md:justify-start gap-4">
                                    <Button variant="outline" size="sm" className="rounded-full border-gray-200 bg-white hover:text-green-600">
                                        Follow on Twitter
                                    </Button>
                                    <Button variant="outline" size="sm" className="rounded-full border-gray-200 bg-white hover:text-green-600">
                                        Visit Website
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </main>

            {/* Call to Action Section */}
            <section className="bg-gray-900 py-24 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-8 px-4 py-2">
                        Secure Your Investment
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 tracking-tight max-w-2xl mx-auto">
                        Ready to verify your dream plot in Varanasi?
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto">
                        Don't risk your hard-earned money. Join 500+ satisfied investors
                        who chose PropertyPass for 100% peace of mind.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" className="bg-green-600 hover:bg-green-700 h-16 px-10 text-lg font-bold rounded-2xl w-full sm:w-auto shadow-2xl shadow-green-600/20">
                            Start Free Verification
                        </Button>
                        <Button size="lg" variant="outline" className="h-16 px-10 text-lg font-bold rounded-2xl w-full sm:w-auto border-gray-700 text-white hover:bg-white/5">
                            Talk to an Expert
                        </Button>
                    </div>
                    <div className="mt-12 flex items-center justify-center gap-8 grayscale opacity-50">
                        <p className="text-gray-500 text-sm flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500" /> Government Approved
                        </p>
                        <p className="text-gray-500 text-sm flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500" /> 4.9/5 Rating
                        </p>
                        <p className="text-gray-500 text-sm flex items-center gap-2 font-bold">
                            <Shield className="w-4 h-4 text-green-500" /> ISO Certified
                        </p>
                    </div>
                </div>
            </section>

            {/* Related Posts Link */}
            <section className="py-20 border-t border-gray-100 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="flex items-center justify-between mb-10">
                        <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Read next</h2>
                        <Button variant="ghost" className="text-green-600 font-bold hover:bg-green-50" onClick={() => router.push('/blog')}>
                            View all posts <ChevronRight className="ml-1 w-4 h-4" />
                        </Button>
                    </div>

                    <div className="group cursor-pointer p-6 rounded-3xl border border-gray-100 hover:border-green-500/30 hover:bg-green-50/30 transition-all duration-300" onClick={() => router.push('/blog')}>
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                                <img src="https://images.pexels.com/photos/8469930/pexels-photo-8469930.jpeg" alt="Recent post" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <Badge variant="outline" className="border-green-200 text-green-600 mb-2">Legal Guide</Badge>
                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">7 Documents you MUST check before buying a plot in Varanasi</h3>
                                <p className="text-gray-500 text-sm mt-1">Oct 12, 2023 • 5 min read</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
