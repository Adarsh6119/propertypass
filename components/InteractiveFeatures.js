'use client'

import { useState } from 'react'
import {
  FileCheck, QrCode, Smartphone, BadgeCheck, ChevronRight
} from 'lucide-react'

const features = [
  {
    icon: FileCheck,
    title: 'Document Verification',
    description: 'Upload 5 key legal documents - Sale Deed, Tax Receipt, EC, Khata & RERA. Our system validates and creates a trust score.',
    color: 'bg-green-500'
  },
  {
    icon: QrCode,
    title: 'QR Code Generation',
    description: 'Get a unique QR code for each property. Print A4 stickers to paste on property boards, gates, or windows.',
    color: 'bg-blue-500'
  },
  {
    icon: Smartphone,
    title: 'Instant Buyer Verification',
    description: 'Buyers scan the QR code and instantly see verified documents, property details, and agent contact.',
    color: 'bg-purple-500'
  },
  {
    icon: BadgeCheck,
    title: 'Green Verified Badge',
    description: 'Properties with 3+ verified documents get the prestigious green "VERIFIED" badge that builds instant trust.',
    color: 'bg-emerald-500'
  }
]

export default function InteractiveFeatures() {
  const [activeFeature, setActiveFeature] = useState(0)

  return (
    <div className="space-y-4">
      {features.map((feature, i) => (
        <div
          key={i}
          className={`p-6 rounded-2xl cursor-pointer transition-all ${activeFeature === i
            ? 'bg-green-50 border-2 border-green-500 shadow-lg'
            : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
            }`}
          onClick={() => setActiveFeature(i)}
        >
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <feature.icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
            <ChevronRight className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform ${activeFeature === i ? 'rotate-90' : ''}`} />
          </div>
        </div>
      ))}
    </div>
  )
}
