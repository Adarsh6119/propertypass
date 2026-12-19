import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import {
  MapPin, Shield, Home, ChevronRight, CheckCircle2, AlertTriangle, Landmark, Phone, Navigation, HelpCircle, ArrowRight,
  Mountain, Trees, Construction, Waves, BarChart3, OctagonAlert, Calculator, FileText, Map as MapIcon
} from 'lucide-react'

export const metadata = {
  title: 'Best Areas to Buy Residential Plot in Varanasi (2026) — Zone-Wise Guide | PropertyPass',
  description: 'Varanasi mein ghar banane ke liye sabse acche residential plot areas ki complete list ✅ North, South, Shivpur-Tarna, Ramnagar side — 80+ areas covered. Khasra check mandatory!',
  keywords: [
    'residential plot varanasi',
    'best area to buy plot in varanasi',
    'varanasi me plot kahan le',
    'ghar banane ke liye plot varanasi',
    'residential plot areas varanasi 2026',
    'varanasi plot zone wise list',
    'north varanasi plot areas',
    'shivpur tarna plot varanasi',
    'south varanasi residential area',
    'ramnagar plot area',
    'varanasi me zameen kaha le',
    'plot for house construction varanasi',
    'vda approved residential plot varanasi',
    'varanasi real estate areas 2026'
  ],
  alternates: {
    canonical: 'https://propertypass.in/guides/residential-plot-areas-varanasi',
  },
  openGraph: {
    title: 'Best Areas to Buy Residential Plot in Varanasi (2026) — Zone-Wise Guide',
    description: 'Varanasi mein residential plot ke liye 80+ areas ki zone-wise list. North, South, East, West sab covered. Final decision khasra number par hoga.',
    url: 'https://propertypass.in/guides/residential-plot-areas-varanasi',
    type: 'article',
  },
}

const zones = [
  {
    id: 'north-varanasi',
    name: 'North Varanasi Side',
    icon: Mountain,
    color: 'emerald',
    gradient: 'from-emerald-600 to-teal-700',
    lightBg: 'bg-emerald-50',
    borderColor: 'border-emerald-500',
    textColor: 'text-emerald-700',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    description: 'North Varanasi mein Sarnath, Ashapur, Pandeypur jaise rapidly developing areas hain. BHU aur Ring Road connectivity excellent hai.',
    areas: [
      'Ashapur', 'Akatha', 'Sarnath', 'Mawaiya', 'Pahariya',
      'Pandeypur', 'Daulatpur', 'Ramrepur', 'Lalpur', 'Mirapur Basahi',
      'Bada Lalpur', 'Goithaha', 'Daniyalpur', 'Soyepur', 'Tilmapur',
      'Ledhupur', 'Sarsauli', 'Khajuri', 'Taktakpur', 'Hukulganj'
    ]
  },
  {
    id: 'shivpur-tarna',
    name: 'Shivpur–Tarna Side',
    icon: Home,
    color: 'blue',
    gradient: 'from-blue-600 to-indigo-700',
    lightBg: 'bg-blue-50',
    borderColor: 'border-blue-500',
    textColor: 'text-blue-700',
    badgeBg: 'bg-blue-100 text-blue-800',
    description: 'Shivpur aur Tarna side mein affordable plots milte hain. Varanasi Cantt Station se connectivity achhi hai. Developing infrastructure zone.',
    areas: [
      'Shivpur', 'Tarna', 'Suddhipur', 'Bharlai', 'Navalpur',
      'Laxmanpur', 'Narayanpur', 'Kadipur', 'Indrapur', 'Dandupur',
      'Ganeshpur', 'Parmanandpur', 'Harhua', 'Bhagatpur', 'Chataripur',
      'Panchkroshi Road Side'
    ]
  },
  {
    id: 'south-varanasi',
    name: 'South Varanasi Side',
    icon: Trees,
    color: 'amber',
    gradient: 'from-amber-600 to-orange-700',
    lightBg: 'bg-amber-50',
    borderColor: 'border-amber-500',
    textColor: 'text-amber-700',
    badgeBg: 'bg-amber-100 text-amber-800',
    description: 'South Varanasi mein BHU campus ke paas premium areas hain. Chitaipur, Sundarpur jaise areas mein property value consistently badh rahi hai.',
    areas: [
      'Chitaipur', 'Kandwa', 'Kanchanpur', 'Aveleshpur', 'Sundarpur',
      'Naria', 'Bhikharipur', 'Karaundi', 'Sarainandan', 'Jolha',
      'Newada', 'Samne Ghat', 'Nagwa', 'Mahamana Nagar', 'Kardmeshwar Side'
    ]
  },
  {
    id: 'west-southwest-varanasi',
    name: 'West / South-West Varanasi Side',
    icon: Construction,
    color: 'purple',
    gradient: 'from-purple-600 to-violet-700',
    lightBg: 'bg-purple-50',
    borderColor: 'border-purple-500',
    textColor: 'text-purple-700',
    badgeBg: 'bg-purple-100 text-purple-800',
    description: 'Lahartara, Lohta, Manduadih side commercial + residential dono options milte hain. Industrial growth zone ke paas future value high hai.',
    areas: [
      'Lahartara', 'Manduadih', 'Shivdaspur', 'Bhullanpur', 'Chandpur',
      'Lohta', 'Bhitari', 'Kerakatpur', 'Hariharpur', 'Churamanpur',
      'Fulwariya', 'Maheshpur', 'Haraharpur', 'Darekhu', 'Vitthalpur'
    ]
  },
  {
    id: 'ramnagar-mughal-sarai',
    name: 'Ramnagar & Mughal Sarai / Pt. Deen Dayal Nagar Side',
    icon: Waves,
    color: 'rose',
    gradient: 'from-rose-600 to-red-700',
    lightBg: 'bg-rose-50',
    borderColor: 'border-rose-500',
    textColor: 'text-rose-700',
    badgeBg: 'bg-rose-100 text-rose-800',
    description: 'Ramnagar aur Mughal Sarai (DDN) mein abhi rates comparatively kam hain. Bridge connectivity improve hone se future growth expected hai.',
    areas: [
      'Ramnagar', 'Dahiya', 'Sujabad', 'Dandi', 'Mughal Sarai / Pt. Deen Dayal Nagar Side'
    ]
  }
]

const faqs = [
  {
    q: 'Varanasi mein residential plot lene ke liye sabse accha area kaun sa hai?',
    a: 'Sabse accha area aapke budget aur purpose par depend karta hai. Premium areas mein Sundarpur, Nagwa, Chitaipur aur Pandeypur aate hain. Affordable options mein Shivpur-Tarna side, Harhua, Lohta aur Ramnagar side areas best hain. Par final decision area ke naam par nahi, exact khasra/araazi number par hona chahiye — kyunki ek hi area mein kuch plot residential aur kuch green belt ho sakte hain.'
  },
  {
    q: 'Kya kisi bhi area mein plot le kar ghar bana sakte hain?',
    a: 'Nahi! Ghar banane ke liye plot ka VDA Master Plan 2031 mein residential zone mein hona zaroori hai. Agar plot green belt, agricultural, ya road reservation zone mein hai to building permission nahi milegi. Isliye plot lene se pehle exact khasra number check karwana mandatory hai.'
  },
  {
    q: 'Plot lene se pehle kya kya verify karna chahiye?',
    a: 'Plot lene se pehle ye cheezein verify karni chahiye: (1) VDA Master Plan mein land use check karein — residential hai ya nahi, (2) Bhulekh par khasra/khatauni verify karein, (3) Encumbrance Certificate (non-lien) lein, (4) Previous sale deeds chain check karein, (5) Physical survey karwayein — actual measurement aur possession verify karein, (6) RERA registration check karein agar colony plot hai to.'
  },
  {
    q: 'Green belt ya agricultural land par plot le liya to kya hoga?',
    a: 'Agar aapne green belt ya agricultural land par plot liya to: (1) Building permission nahi milegi, (2) Bank loan reject hoga, (3) VDA demolition notice bhej sakta hai, (4) Electricity ka permanent meter nahi lagega, (5) Resale value almost zero ho jayegi. Isliye hamesha VDA approved residential zone mein hi plot lein.'
  },
  {
    q: 'Varanasi mein plot ka khasra number kaise check karein?',
    a: 'UP Bhulekh portal (upbhulekh.gov.in) par jaake Varanasi district select karein, phir tehsil aur village choose karein. Wahan khasra number search karke ownership details, land type aur khatauni dekh sakte hain. PropertyPass par bhi aap free mein ye verification karwa sakte hain.'
  },
  {
    q: 'North Varanasi side mein konse areas mein plot lena safe hai?',
    a: 'North Varanasi mein Sarnath, Pandeypur, Ashapur, Mawaiya aur Lalpur relatively developed areas hain jahan VDA approved plots milne ki possibility zyada hai. Lekin har area mein safe/unsafe dono tarah ke plots hain — isliye khasra level verification mandatory hai.'
  },
  {
    q: 'PropertyPass se plot verification kaise karwayein?',
    a: 'PropertyPass par aap WhatsApp par plot ka khasra number ya location bhej kar free verification request kar sakte hain. Humari team VDA approval, bhulekh records, encumbrance certificate, aur on-ground survey sab check karke aapko detailed report deti hai.'
  }
]

function generateSlug(area) {
  return area.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function ResidentialPlotAreasVaranasi() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Best Areas to Buy Residential Plot in Varanasi (2026) — Zone-Wise Guide",
    "description": "Complete zone-wise list of 80+ areas in Varanasi where you can buy residential plots for house construction. Covers North, South, Shivpur-Tarna, West and Ramnagar sides.",
    "author": {
      "@type": "Organization",
      "name": "PropertyPass",
      "url": "https://propertypass.in"
    },
    "publisher": {
      "@type": "Organization",
      "name": "PropertyPass",
      "url": "https://propertypass.in"
    },
    "datePublished": "2026-08-13",
    "dateModified": "2026-08-13",
    "mainEntityOfPage": "https://propertypass.in/guides/residential-plot-areas-varanasi"
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://propertypass.in" },
      { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://propertypass.in/guides" },
      { "@type": "ListItem", "position": 3, "name": "Residential Plot Areas Varanasi", "item": "https://propertypass.in/guides/residential-plot-areas-varanasi" }
    ]
  }

  const totalAreas = zones.reduce((sum, z) => sum + z.areas.length, 0)

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />

      {/* Hero Section */}
      <section className="pt-28 pb-16 md:pb-20 bg-gradient-to-br from-gray-950 via-green-950 to-emerald-950 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/guides/circle-rate-varanasi-2026" className="hover:text-white transition-colors">Guides</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-green-400">Residential Plot Areas</span>
          </nav>

          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-5 px-4 py-1.5 text-sm font-semibold">
            <MapPin className="w-3.5 h-3.5 mr-1.5" /> {totalAreas}+ Areas Covered — Updated August 2026
          </Badge>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight leading-[1.1]">
            Varanasi Mein Ghar Banane Ke Liye<br />
            <span className="text-green-400">Best Residential Plot Areas</span> (2026)
          </h1>
          <p className="text-base md:text-lg text-gray-300 max-w-3xl leading-relaxed mb-8">
            Agar aap Varanasi mein residential plot dhundh rahe hain to ye guide aapke liye hai. Yahan par
            sabse useful areas ki <strong className="text-white">zone-wise complete list</strong> di gayi hai.
            Lekin yaad rakhein — <strong className="text-amber-300">final decision area ke naam par nahi, balki exact khasra/araazi number par hoga</strong> — kyunki ek hi area mein kuch plot residential aur kuch green belt/agricultural ho sakte hain.
          </p>

          {/* Zone Quick Jump Links */}
          <div className="flex flex-wrap gap-3">
            {zones.map(zone => (
              <a
                key={zone.id}
                href={`#${zone.id}`}
                className="bg-white/10 hover:bg-green-600/80 backdrop-blur-sm border border-white/10 hover:border-green-500 transition-all px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <zone.icon className="h-4 w-4" /> {zone.name.split(' /')[0].split(' &')[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Important Warning Banner */}
      <section className="py-6 bg-amber-50 border-b border-amber-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-start gap-4 p-5 bg-amber-100/50 rounded-2xl border border-amber-200">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 text-base mb-1">Important — Plot Lene Se Pehle Zaroor Padhein</h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                Neeche di gayi list practically useful areas ki hai jahan residential plots mil sakte hain. Lekin <strong>har area mein har plot residential nahi hota.</strong> Kuch plots green belt, agricultural, ya road-reservation mein ho sakte hain. Isliye final decision se pehle <strong>exact khasra/araazi number ki VDA Master Plan mein verification</strong> zaroori hai.
                {' '}<Link href="/varanasi-property-verification" className="text-green-700 font-bold underline hover:text-green-600">Free Verification Karwayein →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-green-600">{totalAreas}+</div>
              <div className="text-sm text-gray-500 mt-1 font-medium">Areas Listed</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-green-600">5</div>
              <div className="text-sm text-gray-500 mt-1 font-medium">Zones Covered</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-green-600">Free</div>
              <div className="text-sm text-gray-500 mt-1 font-medium">First Verification</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-green-600">2026</div>
              <div className="text-sm text-gray-500 mt-1 font-medium">Updated Data</div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone Sections */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl space-y-16">
          {zones.map((zone, zoneIndex) => (
            <div key={zone.id} id={zone.id} className="scroll-mt-28">
              {/* Zone Header */}
              <div className={`bg-gradient-to-r ${zone.gradient} rounded-3xl p-6 md:p-8 text-white mb-8 shadow-xl`}>
                <div className="flex items-center gap-3 mb-3">
                  <zone.icon className="h-8 w-8" />
                  <div>
                    <Badge className="bg-white/20 text-white border-white/30 text-xs font-bold mb-1">
                      ZONE {zoneIndex + 1} OF 5
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                      {zone.name}
                    </h2>
                  </div>
                </div>
                <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-2xl mt-2">
                  {zone.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-xl text-sm font-semibold">
                  <Home className="w-4 h-4" /> {zone.areas.length} Areas in this Zone
                </div>
              </div>

              {/* Area Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
                {zone.areas.map((area) => {
                  const slug = generateSlug(area)
                  const plotVerificationLink = `/plot-verification/${slug}-varanasi`
                  return (
                    <Link
                      key={area}
                      href={plotVerificationLink}
                      className={`group relative bg-white p-4 md:p-5 rounded-2xl border border-gray-100 hover:border-green-400 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <h3 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors text-sm md:text-base leading-tight">
                            {area}
                          </h3>
                          <span className="text-[11px] text-gray-400 mt-1 block">Varanasi</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-green-500 transition-colors flex-shrink-0 mt-0.5" />
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-green-700 font-medium">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verification Available</span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to Verify Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4 text-center">
            Plot Lene Se Pehle <span className="text-green-600">Ye 6 Cheezein Zaroor Check Karein</span>
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
            Area shortlist karne ke baad neeche diye gaye steps follow karein — warna lakho ka nuksaan ho sakta hai.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { step: '01', title: 'VDA Master Plan Check', desc: 'Plot ka khasra VDA Master Plan 2031 mein residential zone mein hai ya nahi — ye sabse pehle check karein. Green belt mein hai to building permission nahi milegi.', icon: <Landmark className="w-5 h-5" /> },
              { step: '02', title: 'Bhulekh Khasra/Khatauni Verify', desc: 'UP Bhulekh par land ownership, plot type aur khatauni details verify karein. Khasra number galat hone par fraud ho sakta hai.', icon: <Shield className="w-5 h-5" /> },
              { step: '03', title: 'Encumbrance Certificate (EC)', desc: 'Sub-Registrar Office se 13 saal ka EC lein. Isse pata chalega ki plot par koi bank loan, court case ya lien to nahi hai.', icon: <CheckCircle2 className="w-5 h-5" /> },
              { step: '04', title: 'Sale Deed Chain Check', desc: 'Previous 30 saal ki sale deed chain verify karein. Koi bhi broken link fraud ka signal ho sakta hai.', icon: <Navigation className="w-5 h-5" /> },
              { step: '05', title: 'Physical Survey', desc: 'Actual plot measurement, boundaries aur possession verify karein. Registry mein 1000 sq ft aur zameen par 800 sq ft — ye common scam hai.', icon: <MapPin className="w-5 h-5" /> },
              { step: '06', title: 'RERA Check (Colony Plots)', desc: 'Agar colony mein plot le rahe hain to RERA registration mandatory hai. UP RERA portal par verify karein.', icon: <Home className="w-5 h-5" /> },
            ].map((item) => (
              <div key={item.step} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 text-green-700 rounded-xl flex items-center justify-center font-black text-sm group-hover:bg-green-600 group-hover:text-white transition-colors">
                    {item.step}
                  </div>
                  <div className="text-green-600">{item.icon}</div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-green-950 via-gray-900 to-slate-900">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
            <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4">
              Plot Verification Free Mein Karwayein
            </h2>
            <p className="text-gray-300 text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Aapne area shortlist kar liya? Ab apne plot ka khasra number bhejein — humari team VDA approval, bhulekh records, aur ground verification sab check karegi. <strong className="text-green-300">Pehli verification bilkul FREE hai.</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ki%20verification%20karwani%20hai.%20Khasra%20number%20hai:%20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-2xl text-base shadow-xl shadow-green-900/30 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Phone className="w-5 h-5" />
                WhatsApp Par Free Verification
              </a>
              <Link
                href="/varanasi-property-verification"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl text-base border border-white/20 transition-all"
              >
                All Localities Explore Karein <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-3 text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-center mb-12">Varanasi mein residential plot se related common sawaal</p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 flex gap-3">
                  <span className="text-green-500 font-extrabold">Q{index + 1}.</span>
                  {faq.q}
                </h3>
                <div className="pl-9 border-l-2 border-green-100">
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 bg-green-600 text-white p-8 md:p-10 rounded-3xl text-center shadow-2xl shadow-green-600/20">
            <h3 className="text-xl md:text-2xl font-bold mb-3">Aur Koi Sawaal Hai?</h3>
            <p className="text-green-100 mb-6">Humari team aapki madad ke liye hamesha available hai. Pehli verification free hai.</p>
            <a
              href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20Varanasi%20mein%20residential%20plot%20ke%20baare%20mein%20jaankaari%20chahiye."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-green-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all active:scale-95 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              WhatsApp Par Puchein
            </a>
          </div>
        </div>
      </section>

      {/* Internal Links SEO Section */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-green-600" />
            Related Guides & Tools
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Link href="/guides/circle-rate-varanasi-2026" className="group p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 text-green-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 group-hover:text-white transition-colors"><BarChart3 className="w-5 h-5" /></div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-600 transition-colors">Circle Rate Varanasi 2026</h3>
                <p className="text-xs text-gray-500">Area-wise latest circle rates</p>
              </div>
            </Link>
            <Link href="/guides/illegal-colonies-varanasi" className="group p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 text-red-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 group-hover:text-white transition-colors"><OctagonAlert className="w-5 h-5" /></div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-600 transition-colors">Illegal Colonies List</h3>
                <p className="text-xs text-gray-500">VDA unapproved colony warning</p>
              </div>
            </Link>
            <Link href="/guides/vda-approved-plot-check" className="group p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors"><CheckCircle2 className="w-5 h-5" /></div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-600 transition-colors">VDA Approved Plot Check</h3>
                <p className="text-xs text-gray-500">Verify VDA approval status</p>
              </div>
            </Link>
            <Link href="/tools/stamp-duty-calculator" className="group p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors"><Calculator className="w-5 h-5" /></div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-600 transition-colors">Stamp Duty Calculator</h3>
                <p className="text-xs text-gray-500">Registry cost estimate karein</p>
              </div>
            </Link>
            <Link href="/guides/registry-cost-varanasi" className="group p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors"><FileText className="w-5 h-5" /></div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-600 transition-colors">Registry Cost Guide</h3>
                <p className="text-xs text-gray-500">Complete registry cost breakdown</p>
              </div>
            </Link>
            <Link href="/varanasi-property-verification" className="group p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 text-green-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 group-hover:text-white transition-colors"><MapIcon className="w-5 h-5" /></div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-600 transition-colors">All 240+ Localities</h3>
                <p className="text-xs text-gray-500">Full Varanasi coverage</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
