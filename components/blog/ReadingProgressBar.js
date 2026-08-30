'use client'

import { useState, useEffect } from 'react'

export default function ReadingProgressBar() {
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight
            const currentScroll = window.scrollY
            if (totalScroll > 0) {
                setScrollProgress((currentScroll / totalScroll) * 100)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="fixed top-20 left-0 w-full h-1 z-50 pointer-events-none">
            <div
                className="h-full bg-green-500 transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
            ></div>
        </div>
    )
}
