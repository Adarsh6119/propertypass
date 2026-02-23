'use client'

import { useState, useEffect } from 'react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
    Calendar, Clock, ArrowRight, BookOpen, Search,
    ChevronRight, Sparkles, TrendingUp, Filter
} from 'lucide-react'
import { Input } from '@/components/ui/input'

export default function BlogListingPage() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeCategory, setActiveCategory] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            const res = await fetch('/api/blog/posts')
            if (res.ok) {
                const data = await res.json()
                setPosts(data.posts || [])
            }
        } catch (err) {
            console.error('Failed to fetch posts:', err)
        } finally {
            setLoading(false)
        }
    }

    const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))]

    const filteredPosts = posts.filter(post => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return (
        <div className="min-h-screen bg-gray-50/50">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-6 px-4 py-1.5 text-sm backdrop-blur-md">
                            <Sparkles className="w-4 h-4 mr-2" />
                            Latest Insights & Updates
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                            PropertyPass <span className="text-green-400">Insights</span>
                        </h1>
                        <p className="text-xl text-green-100/80 leading-relaxed mb-8">
                            Expert advice on property verification, Varanasi real estate market trends,
                            and tips for safer property transactions.
                        </p>

                        <div className="relative max-w-xl mx-auto shadow-2xl">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                placeholder="Search articles, tips, guides..."
                                className="pl-12 h-14 bg-white/10 backdrop-blur-md border-white/20 text-white placeholder:text-green-100/50 rounded-2xl focus:ring-green-500/50 focus:border-green-500"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters Section */}
            <section className="py-8 border-b bg-white sticky top-20 z-40 shadow-sm transition-all duration-300">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
                            <Filter className="w-4 h-4 text-gray-400 mr-2 hidden md:block" />
                            {categories.map(cat => (
                                <Button
                                    key={cat}
                                    variant={activeCategory === cat ? 'default' : 'ghost'}
                                    className={`rounded-full px-6 whitespace-nowrap ${activeCategory === cat
                                            ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20'
                                            : 'text-gray-500 hover:text-green-600 hover:bg-green-50'
                                        }`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </Button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium whitespace-nowrap">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span>Showing {filteredPosts.length} professional articles</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-16 container mx-auto px-4">
                {loading ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="bg-white rounded-3xl h-[450px] animate-pulse border"></div>
                        ))}
                    </div>
                ) : filteredPosts.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                        {filteredPosts.map((post, idx) => (
                            <Card
                                key={post.id}
                                className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden bg-white flex flex-col h-full border-b-4 border-b-transparent hover:border-b-green-500"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={post.coverImage || `https://images.pexels.com/photos/84699${30 + (idx % 10)}/pexels-photo-84699${30 + (idx % 10)}.jpeg`}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <Badge className="bg-green-600/90 backdrop-blur-md text-white border-0 px-3 py-1">
                                            {post.category}
                                        </Badge>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                        <span className="text-white font-semibold flex items-center">
                                            Read Article <ArrowRight className="ml-2 w-4 h-4" />
                                        </span>
                                    </div>
                                </div>

                                <CardContent className="p-8 flex-1 flex flex-col">
                                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-medium uppercase tracking-wider">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5 text-green-600" />
                                            {new Date(post.published_at || post.created_at).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5 text-green-600" />
                                            5 min read
                                        </span>
                                    </div>

                                    <CardTitle className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors leading-tight">
                                        <a href={`/blog/${post.slug}`}>{post.title}</a>
                                    </CardTitle>

                                    <p className="text-gray-600 mb-8 line-clamp-3 leading-relaxed">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold border border-green-200">
                                                PP
                                            </div>
                                            <div className="text-sm font-bold text-gray-900">
                                                {post.author}
                                            </div>
                                        </div>
                                        <a
                                            href={`/blog/${post.slug}`}
                                            className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-green-600 group-hover:text-white transition-all duration-300"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border">
                        <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">No articles found</h3>
                        <p className="text-gray-500">We couldn't find any articles matching your search or category.</p>
                        <Button
                            className="mt-6 bg-green-600 hover:bg-green-700"
                            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                        >
                            Show all articles
                        </Button>
                    </div>
                )}
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-green-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-green-600 rounded-[3rem] p-10 md:p-16 text-white text-center relative overflow-hidden shadow-2xl shadow-green-600/20">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay ahead with property tips</h2>
                            <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
                                Join 500+ Varanasi investors and agents receiving our weekly digest
                                of market updates and verification advice.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                                <Input
                                    placeholder="Enter your email"
                                    className="h-14 bg-white border-0 text-gray-900 placeholder:text-gray-400 rounded-2xl"
                                />
                                <Button className="h-14 px-8 bg-gray-950 hover:bg-black font-bold text-lg rounded-2xl shadow-xl">
                                    Subscribe
                                </Button>
                            </div>
                            <p className="text-green-200/60 text-sm mt-6 flex items-center justify-center gap-2">
                                <Shield className="w-4 h-4" /> No spam, just pure verification insights.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

function Shield(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </svg>
    )
}
