'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Play } from 'lucide-react'

export function ScrollToAuthButton({ children, className, variant, size }) {
  return (
    <Button
      size={size || "lg"}
      variant={variant}
      className={className}
      onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })}
    >
      {children}
    </Button>
  )
}

export function ScrollToHowItWorksButton() {
  return (
    <Button
      size="lg"
      variant="outline"
      className="h-12 px-6 text-sm font-semibold rounded-xl border-white/30 bg-transparent text-white hover:bg-white hover:text-gray-900"
      onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
    >
      <Play className="mr-2 h-4 w-4" />
      See How It Works
    </Button>
  )
}
