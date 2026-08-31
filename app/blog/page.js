import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import BlogFilterUI from '@/components/blog/BlogFilterUI'
import { getStaticBlogListingPosts } from '@/app/data/blog-posts'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export const dynamic = 'force-static'

export const metadata = {
    title: 'PropertyPass Insights | Plot Verification & Varanasi Real Estate Guides',
    description: 'Expert advice on property verification in Varanasi, UP RERA guidelines, VDA approvals, stamp duty rates, and tips for zero-risk real estate investment.',
    keywords: [
        'varanasi plot verification',
        'vda approved plots varanasi',
        'varanasi real estate blog',
        'dakhil kharij varanasi',
        'encumbrance certificate varanasi'
    ],
    alternates: {
        canonical: 'https://propertypass.in/blog',
    },
    openGraph: {
        title: 'PropertyPass Insights | Plot Verification & Varanasi Real Estate Guides',
        description: 'Expert advice on property verification in Varanasi, VDA approvals, and tips for zero-risk property transactions.',
        url: 'https://propertypass.in/blog',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'website',
    },
}

export default async function BlogListingPage() {
    // Only use lightweight static posts at build time to keep ISR page under Vercel's size limit.
    // BlogFilterUI will fetch the full list (including MongoDB posts) client-side via the API.
    const posts = getStaticBlogListingPosts()

    const blogListSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "PropertyPass Insights",
        "description": "Expert advice on property verification and Varanasi real estate market trends.",
        "url": "https://propertypass.in/blog",
        "blogPost": posts.map(post => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "url": `https://propertypass.in/blog/${post.slug}`,
            "datePublished": post.published_at || post.created_at,
            "author": { "@type": "Person", "name": post.author || "PropertyPass Team" }
        }))
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
            />
            <Header />

            {/* Interactive Search, Filter & Blog Cards Grid */}
            <BlogFilterUI initialPosts={posts} />

            {/* Newsletter Section */}
            <section className="py-20 bg-green-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-green-600 rounded-[3rem] p-10 md:p-16 text-white text-center relative overflow-hidden shadow-2xl shadow-green-600/20">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay ahead with property verification tips</h2>
                            <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
                                Join 500+ Varanasi investors and agents receiving our weekly digest
                                of market updates and verification advice.
                            </p>
                            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" action="#">
                                <Input
                                    placeholder="Enter your email"
                                    className="h-14 bg-white border-0 text-gray-900 placeholder:text-gray-400 rounded-2xl"
                                    type="email"
                                    required
                                />
                                <Button className="h-14 px-8 bg-gray-950 hover:bg-black font-bold text-lg rounded-2xl shadow-xl" type="submit">
                                    Subscribe
                                </Button>
                            </form>
                            <p className="text-green-200/60 text-sm mt-6 flex items-center justify-center gap-2">
                                🛡️ No spam, just pure verification insights.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

