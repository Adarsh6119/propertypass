'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function AuthRedirect() {
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/user')
        if (res.ok) {
          const text = await res.text()
          if (text) {
            const data = JSON.parse(text)
            if (data?.user) {
              router.push('/dashboard')
            }
          }
        }
      } catch (err) {
        // Silently fail - user just stays on homepage
      }
    }
    checkAuth()
  }, [router])

  // Renders nothing - just handles redirect
  return null
}
