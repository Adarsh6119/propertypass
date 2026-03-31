'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

export default function RelatedContent({ currentSlug, tags = [], limitedTo = 3 }) {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchPosts() {
            try {
                // In a production app, this endpoint would ideally filter by tags on the server
                // For now, we fetch latest posts and filter client-side
                const res = await fetch('/api/blog/posts')
                if (res.ok) {
                    const data = await res.json()
                    const allPosts = data.posts || []
                    
                    // Remove current post
                    const others = allPosts.filter(p => p.slug !== currentSlug && p.status === 'published')
                    
                    // Simple relevance scoring mechanism
                    const scored = others.map(p => {
                        let score = 0;
                        const pTags = p.tags || [];
                        tags.forEach(t => {
                            if (pTags.includes(t)) score += 2;
                        });
                        return { ...p, score }
                    })

                    scored.sort((a, b) => b.score - a.score || new Date(b.created_at) - new Date(a.created_at))
                    setPosts(scored.slice(0, limitedTo))
                }
            } catch (e) {
                console.error("Failed to load related posts")
            } finally {
                setLoading(false)
            }
        }
        fetchPosts()
    }, [currentSlug, tags])

    if (loading) {
        return (
            <div className="mt-16 border-t border-gray-100 pt-16">
                <h3 className="text-2xl font-bold mb-8">Related Reads</h3>
                <div className="grid md:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 w-full rounded-2xl" />)}
                </div>
            </div>
        )
    }

    if (posts.length === 0) return null

    return (
        <div className="mt-16 border-t border-gray-100 pt-16">
            <h3 className="text-2xl font-bold mb-8 text-gray-900">You might also like</h3>
            <div className="grid md:grid-cols-3 gap-6">
                {posts.map(post => (
                    <Link 
                        key={post.id} 
                        href={`/blog/${post.slug}`}
                        className="group bg-gray-50 rounded-2xl p-4 hover:bg-green-50 hover:shadow-lg transition-all border border-transparent hover:border-green-100 flex flex-col h-full"
                    >
                        <div className="rounded-xl overflow-hidden mb-4 relative aspect-video">
                            <img 
                                src={post.coverImage || 'https://images.pexels.com/photos/8469930/pexels-photo-8469930.jpeg'} 
                                alt={post.title}
                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <h4 className="font-bold text-gray-900 group-hover:text-green-700 line-clamp-2 mb-2">
                            {post.title}
                        </h4>
                        <div className="mt-auto flex items-center text-sm font-semibold text-green-600">
                            Read Article <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
