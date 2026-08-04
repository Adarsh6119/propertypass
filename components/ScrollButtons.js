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
      className="h-14 px-8 text-lg border-gray-300"
      onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
    >
      <Play className="mr-2 h-5 w-5" />
      See How It Works
    </Button>
  )
}
