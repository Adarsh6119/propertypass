import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
    Shield, CheckCircle2, MapPin, Home, ArrowLeft, IndianRupee, Ruler, BedDouble,
    Star, Navigation, BadgeCheck, Clock, CircleDashed, ArrowUpRight, ExternalLink
} from 'lucide-react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import PropertyGallery from '@/components/property/PropertyGallery'
import PropertyEnquiryActions from '@/components/property/PropertyEnquiryActions'
import { formatPrice, formatArea, pricePerSqft, propertyCode } from '@/app/components/PropertyCard'
import { getPropertyById, getInitialProperties, staticFeaturedProperties } from '@/app/data/properties-data'
import PropertyCard from '@/app/components/PropertyCard'
import { estimateRegistryCost, formatINR } from '@/lib/registryCost'

// What PropertyPass checks on a listing; shown when a property has no per-document record.
const STANDARD_CHECKS = ['Sale Deed', 'Khatauni', 'VDA Master Plan 2031 alignment', 'RERA registration status']

const DOC_STATUS = {
    verified: { label: 'Verified', icon: CheckCircle2, className: 'text-green-700' },
    review: { label: 'Under review', icon: Clock, className: 'text-amber-700' },
    missing: { label: 'Not submitted', icon: CircleDashed, className: 'text-gray-400' },
}

// Same locality first, then the closest in price.
function pickSimilar(all, property, count = 3) {
    const price = Number(property.price) || 0
    const locality = String(property.locality || '').toLowerCase()
    return all
        .filter(p => p && String(p.id) !== String(property.id))
        .map(p => ({
            p,
            sameLocality: locality && String(p.locality || '').toLowerCase() === locality ? 0 : 1,
            gap: Math.abs((Number(p.price) || 0) - price),
        }))
        .sort((a, b) => a.sameLocality - b.sameLocality || a.gap - b.gap)
        .slice(0, count)
        .map(x => x.p)
}

export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
    // Use only static properties for build — DB properties render on-demand via ISR
    return staticFeaturedProperties.map((prop) => ({
        id: String(prop.id),
    }))
}

export async function generateMetadata({ params }) {
    const property = await getPropertyById(params?.id)

    if (!property) {
        return {
            title: 'Property Not Found | PropertyPass',
            description: 'This property may have been removed or is no longer available.',
        }
    }

    return {
        title: `${property.title} — ${formatPrice(property.price)} | PropertyPass Verified`,
        description: `${property.title} for sale in ${property.location || 'Varanasi'}. ${property.size || ''} ${property.property_type || 'plot'} at ${formatPrice(property.price)}. VDA approved & document verified by PropertyPass.`,
        alternates: {
            canonical: `https://propertypass.in/property/${property.id}`,
        },
        openGraph: {
            title: `${property.title} — ${formatPrice(property.price)}`,
            description: `${property.size || ''} verified ${property.property_type || 'plot'} in ${property.location || 'Varanasi'}. ${property.verification_status === 'verified' ? '✅ PropertyPass Verified' : ''}`,
            url: `https://propertypass.in/property/${property.id}`,
            images: property.photos && property.photos.length > 0
                ? [{ url: property.photos[0], width: 1200, height: 630 }]
                : [{ url: '/og-image.jpg', width: 1200, height: 630 }],
        },
    }
}

export default async function PropertyDetailPage({ params }) {
    const property = await getPropertyById(params?.id)

    if (!property) {
        notFound()
    }

    const photos = property.photos && property.photos.length > 0 ? property.photos : []
    const propertyType = property.property_type || 'plot'

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        "name": property.title,
        "description": property.description || `${property.title} in ${property.location || 'Varanasi'}`,
        "url": `https://propertypass.in/property/${property.id}`,
        "image": photos[0] || "https://propertypass.in/og-image.jpg",
        "offers": {
            "@type": "Offer",
            "price": property.price || 0,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock"
        },
        "address": {
            "@type": "PostalAddress",
            "addressLocality": property.locality || "Varanasi",
            "addressRegion": "Uttar Pradesh",
            "addressCountry": "IN"
        }
    }

    // Build WhatsApp URL server-side
    const whatsappMsg = encodeURIComponent(
        `Hi PropertyPass, I'm interested in: ${property.title} (${formatPrice(property.price)}) in ${property.location || 'Varanasi'}. Property ID: PP-${property.id?.substring(0, 8).toUpperCase()}. Please share more details and arrange a site visit.`
    )
    const whatsappUrl = `https://wa.me/918400565666?text=${whatsappMsg}`

    const area = formatArea(property.size)
    const rate = pricePerSqft(property.price, property.size)
    const code = propertyCode(property.id)
    const typeLabel = propertyType.charAt(0).toUpperCase() + propertyType.slice(1)
    const verified = property.verification_status === 'verified'

    const keyFacts = [
        { icon: IndianRupee, label: 'Price', value: formatPrice(property.price) },
        { icon: Ruler, label: 'Size', value: area || 'N/A' },
        property.bedrooms && { icon: BedDouble, label: 'Config', value: `${property.bedrooms} BHK` },
        { icon: Home, label: 'Type', value: typeLabel },
    ].filter(Boolean)

    const docChecks = Array.isArray(property.doc_checks) ? property.doc_checks : []
    const registryRows = property.price ? [
        { label: 'Male buyer', ...estimateRegistryCost(property.price, 'male') },
        { label: 'Female buyer', ...estimateRegistryCost(property.price, 'female') },
        { label: 'Joint (male + female)', ...estimateRegistryCost(property.price, 'joint') },
    ] : []

    const address = property.location || property.locality || 'Varanasi'
    const mapQuery = encodeURIComponent(/varanasi/i.test(address) ? address : `${address}, Varanasi, Uttar Pradesh`)

    let similar = []
    try {
        similar = pickSimilar(await getInitialProperties(), property)
    } catch {
        similar = []
    }

    const detailRows = [
        { label: 'Property ID', value: code },
        { label: 'Property Type', value: typeLabel },
        { label: 'Price', value: formatPrice(property.price) },
        { label: 'Size / Area', value: area || 'Not specified' },
        property.bedrooms && { label: 'Bedrooms', value: property.bedrooms },
        property.bathrooms && { label: 'Bathrooms', value: property.bathrooms },
        { label: 'Location', value: property.location || 'Varanasi' },
        property.locality && { label: 'Locality', value: property.locality.charAt(0).toUpperCase() + property.locality.slice(1) },
        property.vda_approval_number && { label: 'VDA Approval No.', value: property.vda_approval_number },
        { label: 'Verification Status', value: verified ? 'Admin Verified' : property.verification_status === 'pending' ? 'Pending' : property.verification_status },
        property.created_at && { label: 'Listed On', value: new Date(property.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) },
        { label: 'Listed By', value: property.agent_name || 'PropertyPass Team' },
    ].filter(Boolean)

    return (
        <main className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <Header />

            <div className="pt-[68px]">
                {/* Breadcrumb */}
                <div className="border-b border-gray-200 bg-gray-50">
                    <div className="container mx-auto flex items-center justify-between gap-4 py-3">
                        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-xs text-gray-500">
                            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
                            <span aria-hidden="true">/</span>
                            <Link href="/vda-approved-hub" className="hover:text-green-700 transition-colors">Properties</Link>
                            <span aria-hidden="true">/</span>
                            <span className="truncate text-gray-800">{property.title}</span>
                        </nav>
                        <Link
                            href="/vda-approved-hub"
                            className="hidden shrink-0 items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-green-700 transition-colors sm:flex"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" /> Back to listings
                        </Link>
                    </div>
                </div>

                <div className="container mx-auto py-8 md:py-10">
                    {/* Title row */}
                    <header className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                        <div className="max-w-3xl">
                            <div className="flex flex-wrap items-center gap-2">
                                {verified && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-800">
                                        <BadgeCheck className="h-3.5 w-3.5 text-green-600" /> PropertyPass Verified
                                    </span>
                                )}
                                <span className="rounded-full border border-gray-300 px-2.5 py-1 text-[11px] font-medium text-gray-700">{typeLabel}</span>
                                <span className="text-[11px] text-gray-500">ID {code}</span>
                            </div>
                            <h1 className="mt-4 text-3xl leading-tight text-gray-900 md:text-[2.6rem] md:leading-[1.12]">
                                {property.title}
                            </h1>
                            <p className="mt-3 flex items-start gap-2 text-[15px] text-gray-600">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                                <span>{property.location || 'Varanasi, Uttar Pradesh'}</span>
                            </p>
                        </div>
                        <div className="shrink-0 lg:text-right">
                            <p className="font-display text-4xl leading-none text-gray-900 md:text-5xl">{formatPrice(property.price)}</p>
                            {rate && <p className="mt-2 text-sm text-gray-500">≈ {rate} (approx)</p>}
                        </div>
                    </header>

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
                        {/* Left Column — Images + Details */}
                        <div className="space-y-10 lg:col-span-2">
                            {/* Photo Gallery (Client Component) */}
                            <PropertyGallery
                                photos={photos}
                                title={property.title}
                                verificationStatus={property.verification_status}
                                propertyType={propertyType}
                            />

                            {/* Key facts */}
                            <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 ${keyFacts.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
                                {keyFacts.map((fact, i) => (
                                    <div key={fact.label} className={`bg-white p-5 ${keyFacts.length % 2 === 1 && i === keyFacts.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                                        <fact.icon className="h-5 w-5 text-green-700" />
                                        <dt className="mt-3 text-[10px] font-medium uppercase text-gray-500">{fact.label}</dt>
                                        <dd className="mt-1 text-lg font-semibold text-gray-900">{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>

                            {/* Description */}
                            {property.description && (
                                <section>
                                    <h2 className="text-2xl text-gray-900">About This Property</h2>
                                    <p className="mt-4 whitespace-pre-line text-[15px] leading-[1.8] text-gray-700">{property.description}</p>
                                </section>
                            )}

                            {/* Property Details Table */}
                            <section>
                                <h2 className="text-2xl text-gray-900">Property Details</h2>
                                <dl className="mt-4 divide-y divide-gray-100 border-y border-gray-200">
                                    {detailRows.map((row) => (
                                        <div key={row.label} className="flex items-start justify-between gap-6 py-3.5">
                                            <dt className="shrink-0 text-sm text-gray-500">{row.label}</dt>
                                            <dd className="text-right text-sm font-semibold text-gray-900">{row.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>

                            {/* Document checks */}
                            <section>
                                <h2 className="text-2xl text-gray-900">Documents Checked</h2>
                                {docChecks.length > 0 ? (
                                    <ul className="mt-4 divide-y divide-gray-100 border-y border-gray-200">
                                        {docChecks.map((doc) => {
                                            const status = DOC_STATUS[doc.status] || DOC_STATUS.missing
                                            return (
                                                <li key={doc.name} className="flex items-center justify-between gap-6 py-3.5">
                                                    <span className="text-sm font-medium capitalize text-gray-900">{doc.name}</span>
                                                    <span className={`flex shrink-0 items-center gap-1.5 text-sm font-semibold ${status.className}`}>
                                                        <status.icon className="h-4 w-4" /> {status.label}
                                                    </span>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                ) : (
                                    <>
                                        <p className="mt-3 text-[15px] leading-relaxed text-gray-700">
                                            For every listing our team checks the following. Ask us on WhatsApp for the
                                            document status of this property.
                                        </p>
                                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                            {STANDARD_CHECKS.map((item) => (
                                                <li key={item} className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900">
                                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" /> {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                            </section>

                            {/* Registry cost at this price */}
                            {registryRows.length > 0 && (
                                <section>
                                    <h2 className="text-2xl text-gray-900">Registry Cost at This Price</h2>
                                    <p className="mt-3 text-[15px] leading-relaxed text-gray-700">
                                        Estimated UP stamp duty and registration fee on {formatPrice(property.price)}. Duty is
                                        charged on the circle rate or the deal value, whichever is higher.
                                    </p>
                                    <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200">
                                        <table className="w-full min-w-[480px] text-left text-sm">
                                            <thead className="bg-gray-50 text-[11px] uppercase text-gray-500">
                                                <tr>
                                                    <th className="px-5 py-3 font-medium">Buyer</th>
                                                    <th className="px-5 py-3 text-right font-medium">Stamp duty</th>
                                                    <th className="px-5 py-3 text-right font-medium">Registration</th>
                                                    <th className="px-5 py-3 text-right font-medium">Total</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100">
                                                {registryRows.map((row) => (
                                                    <tr key={row.label}>
                                                        <td className="px-5 py-3.5 font-medium text-gray-900">{row.label}</td>
                                                        <td className="px-5 py-3.5 text-right text-gray-700">{formatINR(row.stampDuty)}</td>
                                                        <td className="px-5 py-3.5 text-right text-gray-700">{formatINR(row.registrationFee)}</td>
                                                        <td className="px-5 py-3.5 text-right font-semibold text-gray-900">{formatINR(row.total)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <Link href="/tools/stamp-duty-calculator" className="pp-link mt-4 inline-flex items-center gap-1 text-sm">
                                        Open the stamp duty calculator <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                </section>
                            )}

                            {/* Location map */}
                            <section>
                                <div className="flex items-end justify-between gap-4">
                                    <h2 className="text-2xl text-gray-900">Location</h2>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline"
                                    >
                                        Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                </div>
                                <p className="mt-3 flex items-start gap-2 text-[15px] text-gray-700">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> {address}
                                </p>
                                <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
                                    <iframe
                                        title={`Map of ${address}`}
                                        src={`https://maps.google.com/maps?q=${mapQuery}&hl=en&z=13&output=embed`}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="block h-[320px] w-full border-0"
                                    />
                                </div>
                                <p className="mt-2 text-xs text-gray-500">
                                    Approximate area from the listed address. The exact plot is shown on the site visit.
                                </p>
                            </section>

                            {/* Verification Trust Strip */}
                            <section className="rounded-2xl bg-gray-900 p-7 text-white sm:p-8">
                                <div className="flex items-start gap-4">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600/20">
                                        <Shield className="h-6 w-6 text-green-400" />
                                    </span>
                                    <div>
                                        <h3 className="font-display text-xl font-medium">PropertyPass Verified</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-gray-300">
                                            This property has been verified by our team. We check Sale Deed, Khatauni,
                                            VDA Master Plan 2031 alignment, and RERA registration status for every listing.
                                        </p>
                                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-gray-200">
                                            {['Title Verified', 'Document Check', 'Site Inspected'].map((item) => (
                                                <li key={item} className="flex items-center gap-1.5">
                                                    <CheckCircle2 className="h-4 w-4 text-green-400" /> {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Right Sidebar — Contact & CTA */}
                        <aside className="lg:col-span-1">
                            <div className="space-y-6 lg:sticky lg:top-24">
                                {/* Price Card */}
                                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
                                    <p className="text-[10px] font-medium uppercase text-gray-500">Asking Price</p>
                                    <p className="mt-1 font-display text-3xl text-gray-900">{formatPrice(property.price)}</p>
                                    {rate && (
                                        <p className="mt-1 text-xs text-gray-500">
                                            ≈ {rate.replace('/sq.ft', '')} per sq.ft (approx)
                                        </p>
                                    )}

                                    <div className="mt-5">
                                        {/* Tracked WhatsApp, Official Call (+91 8400565666) & Quick Callback Form */}
                                        <PropertyEnquiryActions
                                            property={property}
                                            formattedPrice={formatPrice(property.price)}
                                        />
                                    </div>

                                    <p className="mt-4 text-center text-[10px] text-gray-400">
                                        By contacting, you agree to PropertyPass <Link href="/terms" className="underline">Terms of Service</Link>
                                    </p>
                                </div>

                                {/* Quick Info Card */}
                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
                                    <h3 className="text-[11px] font-semibold uppercase text-gray-900">Quick Info</h3>
                                    <ul className="mt-4 space-y-4">
                                        {[
                                            { icon: CheckCircle2, title: 'Admin Verified', text: 'Documents personally checked' },
                                            { icon: Navigation, title: 'Site Visit Available', text: 'Free physical inspection on request' },
                                            { icon: Star, title: 'Premium Listing', text: 'Featured on PropertyPass' },
                                        ].map((item) => (
                                            <li key={item.title} className="flex items-start gap-3">
                                                <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                                                <span>
                                                    <span className="block text-sm font-semibold text-gray-900">{item.title}</span>
                                                    <span className="block text-xs text-gray-500">{item.text}</span>
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
                {/* Similar properties */}
                {similar.length > 0 && (
                    <section className="border-t border-gray-200 bg-gray-50 py-14 md:py-16">
                        <div className="container mx-auto">
                            <div className="mb-8 flex items-end justify-between gap-6">
                                <div>
                                    <p className="pp-eyebrow">Similar Properties</p>
                                    <h2 className="mt-3 text-2xl text-gray-900 md:text-3xl">More verified plots you may like</h2>
                                </div>
                                <Link href="/residential-plot-in-varanasi" className="pp-link hidden shrink-0 text-sm sm:inline">
                                    View all plots
                                </Link>
                            </div>
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {similar.map((item) => (
                                    <PropertyCard key={item.id} prop={item} headingLevel="h3" />
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </div>

            <Footer />
        </main>
    )
}
