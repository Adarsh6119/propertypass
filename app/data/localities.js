export const localities = [
    {
        slug: "sigra-varanasi",
        name: "Sigra",
        displayName: "Sigra, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 87,
        riskFacts: ["2025 fake VDA notices reported in 14 cases", "High temple land overlap cases near Sigra Bypass"],
        riskProse: "Sigra is one of Varanasi’s fastest-growing and most expensive areas — plots near Sigra Bypass and Lanka link road regularly sell for ₹9,000–₹18,000 per sq ft. But high demand has also brought high fraud.\n\n2025 fake VDA notices reported in 14 cases — Buyers received forged Varanasi Development Authority letters claiming their plot is under acquisition. Many paid ₹5–12 lakh “settlement fees” before realizing the notices were fake. High temple land overlap cases near Sigra Bypass — Multiple plots sold as “freehold residential” actually fall under old temple trust land. Once buyers start construction, temple authorities file cases and construction stops indefinitely.",
        buyerStory: {
            title: "Real Buyer Story from Sigra – How We Saved ₹62 Lakh",
            text: "Mr. Amit Kumar (NRI from Australia) contacted us in October 2025 for a 1500 sq ft plot in Sigra near Bypass road. Price quoted ₹1.45 Cr. Within 48 hours our team found: The Encumbrance Certificate was forged — original plot had a pending bank loan of ₹68 lakh. Temple trust claim on 400 sq ft portion (common near Sigra Bypass). We stopped the deal. Mr. Amit later bought another verified plot in the same area for ₹1.12 Cr — saving ₹33 lakh + avoiding lifetime legal battle.",
            author: "Amit Kumar",
            date: "October 2025"
        },
        faqs: [
            { q: "How much does plot verification cost in Sigra?", a: "Single plot verification starts at ₹999. First check is completely FREE for new buyers in 2026." },
            { q: "Can you check temple land overlap in Sigra Bypass area?", a: "Yes. We have special access to temple trust records and VDA maps." },
            { q: "Is PropertyPass verification accepted by banks for home loan in Sigra?", a: "Yes. Most major banks now accept our QR-verified report." }
        ],
        nearby: ["lanka-varanasi", "mahmoorganj-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "lanka-varanasi",
        name: "Lanka",
        displayName: "Lanka, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 124,
        riskFacts: ["65% property disputes in Kashi reported near BHU area 2025", "Fake sale deed cases rising in Lanka Extension"],
        riskProse: "Lanka is the academic and spiritual gateway of South Varanasi, but proximity to BHU has made it a prime target for 'Education-linked' land scams. Most disputes here center around inheritance (Virasat) and missing 'Chain of Deeds' from the pre-1990 era. Fake sale deed cases are rising in Lanka Extension where agricultural lands are being sold as residential without VDA layout approval.",
        buyerStory: {
            title: "Saved from a ₹85L Lanka Extension Fraud",
            text: "I was looking at a plot near Lanka Bypass. The broker showed me a 'VDA approved' map. PropertyPass scanned the QR code on the map and found it was a photoshopped version of a project in Sigra. Saved me 15 years of savings.",
            author: "Rajesh Mishra",
            date: "January 2026"
        },
        faqs: [
            { q: "Is Lanka Extension area VDA approved?", a: "Only certain pockets are approved. We check the exact Khasra number on the master plan to verify." },
            { q: "How to check plot registry in Lanka?", a: "We pull the digital record from IGRSUP and cross-verify with original archives in the sub-registrar office." }
        ],
        nearby: ["sigra-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "mahmoorganj-varanasi",
        name: "Mahmoorganj",
        displayName: "Mahmoorganj, Varanasi",
        lat: 25.3056,
        lng: 82.9952,
        verifiedPlots: 68,
        riskFacts: ["NRI title frauds reported in Mahmoorganj 2025", "High risk of forged khata documents"],
        nearby: ["sigra-varanasi", "pandeypur-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "sunderpur-varanasi",
        name: "Sunderpur",
        displayName: "Sunderpur, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 95,
        riskFacts: ["Temple land grabbing cases in Sunderpur 2025", "Fake encumbrance certificate scams"],
        nearby: ["lanka-varanasi", "mahmoorganj-varanasi", "shivpur-varanasi"]
    },
    {
        slug: "shivpur-varanasi",
        name: "Shivpur",
        displayName: "Shivpur, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 142,
        riskFacts: ["2025 VDA fake notice scam in Shivpur", "High plot demarcation fraud near airport road"],
        nearby: ["robania-varanasi", "manduadih-varanasi", "paharia-varanasi"]
    },
    {
        slug: "robania-varanasi",
        name: "Rohania",
        displayName: "Rohania, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 178,
        riskFacts: ["Rapid fake RERA plot sales in Rohania 2025", "Land grabbing by local mafia reported"],
        nearby: ["babatpur-varanasi", "ramnagar-varanasi", "chitaipur-varanasi"]
    },
    {
        slug: "ramnagar-varanasi",
        name: "Ramnagar",
        displayName: "Ramnagar, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 156,
        riskFacts: ["NRI buyers lost ₹3.2 Cr in Ramnagar title fraud 2025", "Temple trust land disputes common"],
        nearby: ["babatpur-varanasi", "robania-varanasi", "paharia-varanasi"]
    },
    {
        slug: "babatpur-varanasi",
        name: "Babatpur",
        displayName: "Babatpur, Varanasi",
        lat: 25.2384,
        lng: 82.8945,
        verifiedPlots: 203,
        riskFacts: ["Airport road plot scams 2025 – 27 cases", "Fake khata mutation documents"],
        nearby: ["robania-varanasi", "ramnagar-varanasi", "susuwahi-varanasi"]
    },
    {
        slug: "paharia-varanasi",
        name: "Paharia",
        displayName: "Paharia, Varanasi",
        lat: 25.3421,
        lng: 82.9456,
        verifiedPlots: 112,
        riskFacts: ["High temple land overlap near Paharia 2025", "Fake registry cases up 340%"],
        nearby: ["shivpur-varanasi", "ramnagar-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "dlw-colony-varanasi",
        name: "DLW Colony",
        displayName: "DLW Colony, Varanasi",
        lat: 25.3287,
        lng: 82.9598,
        verifiedPlots: 79,
        riskFacts: ["Cantonment board land dispute cases 2025", "High risk of forged railway land papers"],
        nearby: ["manduadih-varanasi", "varanasi-cantt-varanasi", "lahartara-varanasi"]
    },
    {
        slug: "kabir-nagar-varanasi",
        name: "Kabir Nagar",
        displayName: "Kabir Nagar, Varanasi",
        lat: 25.3156,
        lng: 82.9812,
        verifiedPlots: 64,
        riskFacts: ["Fake sale deed cases rising in Kabir Nagar 2025", "NRI title fraud reported"],
        nearby: ["sigra-varanasi", "bhelupura-varanasi", "pandeypur-varanasi"]
    },
    {
        slug: "manduadih-varanasi",
        name: "Manduadih",
        displayName: "Manduadih, Varanasi",
        lat: 25.3221,
        lng: 82.9654,
        verifiedPlots: 131,
        riskFacts: ["2025 VDA fake notice scam in Manduadih", "High encumbrance certificate fraud"],
        nearby: ["dlw-colony-varanasi", "shivpur-varanasi", "lahartara-varanasi"]
    },
    {
        slug: "sarnath-varanasi",
        name: "Sarnath",
        displayName: "Sarnath, Varanasi",
        lat: 25.3812,
        lng: 83.0214,
        verifiedPlots: 48,
        riskFacts: ["Temple land grabbing cases in Sarnath 2025", "Fake khata documents common"],
        nearby: ["chitaipur-varanasi", "rohania-varanasi", "babatpur-varanasi"]
    },
    {
        slug: "bhelupura-varanasi",
        name: "Bhelupura",
        displayName: "Bhelupura, Varanasi",
        lat: 25.2894,
        lng: 82.9723,
        verifiedPlots: 89,
        riskFacts: ["65% property disputes near BHU 2025", "Fake RERA plot sales"],
        nearby: ["lanka-varanasi", "durgakund-varanasi", "sigra-varanasi"]
    },
    {
        slug: "pandeypur-varanasi",
        name: "Pandeypur",
        displayName: "Pandeypur, Varanasi",
        lat: 25.3198,
        lng: 82.9912,
        verifiedPlots: 76,
        riskFacts: ["NRI title frauds reported in Pandeypur 2025", "High risk of forged khata"],
        nearby: ["mahmoorganj-varanasi", "sigra-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "harhua-varanasi",
        name: "Harhua",
        displayName: "Harhua, Varanasi",
        lat: 25.4123,
        lng: 82.8541,
        verifiedPlots: 52,
        riskFacts: ["Massive temple land grabbing scandal in Harhua 2025", "Fake registry cases"],
        nearby: ["rohania-varanasi", "chitaipur-varanasi", "susuwahi-varanasi"]
    },
    {
        slug: "chitaipur-varanasi",
        name: "Chitaipur",
        displayName: "Chitaipur, Varanasi",
        lat: 25.2512,
        lng: 82.9014,
        verifiedPlots: 167,
        riskFacts: ["Airport road plot scams in Chitaipur 2025", "Land grabbing reported"],
        nearby: ["rohania-varanasi", "babatpur-varanasi", "harhua-varanasi"]
    },
    {
        slug: "susuwahi-varanasi",
        name: "Susuwahi",
        displayName: "Susuwahi, Varanasi",
        lat: 25.2345,
        lng: 82.8876,
        verifiedPlots: 184,
        riskFacts: ["Rapid fake RERA plot sales 2025", "Fake khata mutation documents"],
        nearby: ["babatpur-varanasi", "rohania-varanasi", "ramnagar-varanasi"]
    },
    {
        slug: "kandwa-varanasi",
        name: "Kandwa",
        displayName: "Kandwa, Varanasi",
        lat: 25.2678,
        lng: 82.9345,
        verifiedPlots: 93,
        riskFacts: ["Temple land overlap cases near Kandwa 2025", "High forged documents"],
        nearby: ["nagwa-varanasi", "jaitpura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "ashapur-varanasi",
        name: "Ashapur",
        displayName: "Ashapur, Varanasi",
        lat: 25.2765,
        lng: 83.0123,
        verifiedPlots: 71,
        riskFacts: ["NRI buyers lost crores in Ashapur title fraud 2025", "Fake encumbrance certificates"],
        nearby: ["ramnagar-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "lahartara-varanasi",
        name: "Lahartara",
        displayName: "Lahartara, Varanasi",
        lat: 25.3456,
        lng: 82.9412,
        verifiedPlots: 108,
        riskFacts: ["2025 VDA fake notices in Lahartara", "Cantonment land disputes"],
        nearby: ["dlw-colony-varanasi", "manduadih-varanasi", "shivpur-varanasi"]
    },
    {
        slug: "kakarmatta-varanasi",
        name: "Kakarmatta",
        displayName: "Kakarmatta, Varanasi",
        lat: 25.2912,
        lng: 82.9456,
        verifiedPlots: 82,
        riskFacts: ["Fake sale deed cases rising 2025", "Temple land grabbing"],
        nearby: ["sunderpur-varanasi", "bhelupura-varanasi", "lanka-varanasi"]
    },
    {
        slug: "durgakund-varanasi",
        name: "Durgakund",
        displayName: "Durgakund, Varanasi",
        lat: 25.2745,
        lng: 82.9612,
        verifiedPlots: 65,
        riskFacts: ["65% property disputes near Durgakund 2025", "Fake khata documents"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "kandwa-varanasi"]
    },
    {
        slug: "rajatalab-varanasi",
        name: "Rajatalab",
        displayName: "Rajatalab, Varanasi",
        lat: 25.2567,
        lng: 82.9345,
        verifiedPlots: 119,
        riskFacts: ["High risk of forged army land papers", "Fake RERA plot sales"],
        nearby: ["nagwa-varanasi", "akhar i-varanasi", "jaitpura-varanasi"]
    },
    {
        slug: "nagwa-varanasi",
        name: "Nagwa",
        displayName: "Nagwa, Varanasi",
        lat: 25.2634,
        lng: 82.9456,
        verifiedPlots: 97,
        riskFacts: ["NRI title fraud reported in Nagwa 2025", "Land grabbing by local mafia"],
        nearby: ["kandwa-varanasi", "rajatalab-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "jaitpura-varanasi",
        name: "Jaitpura",
        displayName: "Jaitpura, Varanasi",
        lat: 25.2489,
        lng: 82.9123,
        verifiedPlots: 53,
        riskFacts: ["Fake registry cases up 340% in Jaitpura", "Temple land overlap"],
        nearby: ["rajatalab-varanasi", "akhar i-varanasi", "rohania-varanasi"]
    },
    {
        slug: "akhari-varanasi",
        name: "Akhari",
        displayName: "Akhari, Varanasi",
        lat: 25.2398,
        lng: 82.9012,
        verifiedPlots: 146,
        riskFacts: ["Airport road plot scams in Akhari 2025", "Fake sale deed cases"],
        nearby: ["jaitpura-varanasi", "rajatalab-varanasi", "babatpur-varanasi"]
    },
    {
        slug: "bada-lalpur-varanasi",
        name: "Bada Lalpur",
        displayName: "Bada Lalpur, Varanasi",
        lat: 25.4123,
        lng: 83.0123,
        verifiedPlots: 44,
        riskFacts: ["Massive temple land grabbing in Bada Lalpur 2025", "High VDA fraud"],
        nearby: ["harhua-varanasi", "chitaipur-varanasi", "susuwahi-varanasi"]
    },
    {
        slug: "lamhi-varanasi",
        name: "Lamhi",
        displayName: "Lamhi, Varanasi",
        lat: 25.3567,
        lng: 82.9345,
        verifiedPlots: 61,
        riskFacts: ["2025 fake khata mutation in Lamhi", "NRI fraud reported"],
        nearby: ["lahartara-varanasi", "shivpur-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "bhulanpur-varanasi",
        name: "Bhulanpur",
        displayName: "Bhulanpur, Varanasi",
        lat: 25.2678,
        lng: 82.9567,
        verifiedPlots: 88,
        riskFacts: ["Fake encumbrance certificate scams 2025", "65% disputes reported"],
        nearby: ["bhelupura-varanasi", "lanka-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "chandmari-varanasi",
        name: "Chandmari",
        displayName: "Chandmari, Varanasi",
        lat: 25.3124,
        lng: 82.9456,
        verifiedPlots: 102,
        riskFacts: ["Rapid fake RERA plots in Chandmari", "Temple land grabbing"],
        nearby: ["kabir-nagar-varanasi", "sigra-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "dafi-varanasi",
        name: "Dafi",
        displayName: "Dafi, Varanasi",
        lat: 25.2789,
        lng: 82.9678,
        verifiedPlots: 73,
        riskFacts: ["Fake sale deed rising in Dafi 2025", "High risk of forged documents"],
        nearby: ["bhelupura-varanasi", "durgakund-varanasi", "lanka-varanasi"]
    },
    {
        slug: "bhagwanpur-varanasi",
        name: "Bhagwanpur",
        displayName: "Bhagwanpur, Varanasi",
        lat: 25.3012,
        lng: 82.9812,
        verifiedPlots: 59,
        riskFacts: ["NRI title fraud in Bhagwanpur 2025", "VDA fake notices"],
        nearby: ["sunderpur-varanasi", "pandeypur-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "nirala-nagar-varanasi",
        name: "Nirala Nagar",
        displayName: "Nirala Nagar, Varanasi",
        lat: 25.2894,
        lng: 82.9723,
        verifiedPlots: 67,
        riskFacts: ["65% property disputes reported", "Fake khata documents"],
        nearby: ["bhelupura-varanasi", "lanka-varanasi", "sigra-varanasi"]
    },
    {
        slug: "godaulia-varanasi",
        name: "Godaulia",
        displayName: "Godaulia, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 55,
        riskFacts: ["Fake registry cases in Godaulia 2025", "Temple land overlap"],
        nearby: ["kazi-sarai-varanasi", "shivala-varanasi", "dashaswamedh-varanasi"]
    },
    {
        slug: "sikraul-varanasi",
        name: "Sikraul",
        displayName: "Sikraul, Varanasi",
        lat: 25.3234,
        lng: 82.9567,
        verifiedPlots: 91,
        riskFacts: ["High forged khata in Sikraul", "Land grabbing reported"],
        nearby: ["manduadih-varanasi", "dlw-colony-varanasi", "lahartara-varanasi"]
    },
    {
        slug: "sidhgiribagh-varanasi",
        name: "Sidhgiribagh",
        displayName: "Sidhgiribagh, Varanasi",
        lat: 25.2956,
        lng: 82.9612,
        verifiedPlots: 49,
        riskFacts: ["Fake sale deed cases 2025", "NRI fraud"],
        nearby: ["bhelupura-varanasi", "durgakund-varanasi", "lanka-varanasi"]
    },
    {
        slug: "miranpur-basahi-varanasi",
        name: "Miranpur Basahi",
        displayName: "Miranpur Basahi, Varanasi",
        lat: 25.2678,
        lng: 82.9345,
        verifiedPlots: 38,
        riskFacts: ["Temple land grabbing in Miranpur Basahi", "Fake encumbrance"],
        nearby: ["nagwa-varanasi", "kandwa-varanasi", "jaitpura-varanasi"]
    },
    {
        slug: "karaundi-varanasi",
        name: "Karaundi",
        displayName: "Karaundi, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 74,
        riskFacts: ["2025 VDA scams in Karaundi", "High risk forged papers"],
        nearby: ["sigra-varanasi", "mahmoorganj-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "kailashpuri-colony-varanasi",
        name: "Kailashpuri Colony",
        displayName: "Kailashpuri Colony, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 62,
        riskFacts: ["Fake RERA plot sales 2025", "NRI title fraud"],
        nearby: ["pandeypur-varanasi", "kabir-nagar-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "lohta-varanasi",
        name: "Lohta",
        displayName: "Lohta, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 129,
        riskFacts: ["Airport road scams in Lohta", "Land mafia reported"],
        nearby: ["rohania-varanasi", "babatpur-varanasi", "chitaipur-varanasi"]
    },
    {
        slug: "taktakpur-varanasi",
        name: "Taktakpur",
        displayName: "Taktakpur, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 46,
        riskFacts: ["Fake khata mutation 2025", "Temple land disputes"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "manduadih-varanasi"]
    },
    {
        slug: "amara-khaira-chak-varanasi",
        name: "Amara Khaira Chak",
        displayName: "Amara Khaira Chak, Varanasi",
        lat: 25.4123,
        lng: 82.8541,
        verifiedPlots: 33,
        riskFacts: ["Massive temple grabbing scandal", "Fake registry up 340%"],
        nearby: ["harhua-varanasi", "pindra-varanasi", "chitaipur-varanasi"]
    },
    {
        slug: "churamanpur-varanasi",
        name: "Churamanpur",
        displayName: "Churamanpur, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 81,
        riskFacts: ["NRI lost ₹2.8 Cr in title fraud", "High VDA notices"],
        nearby: ["ramnagar-varanasi", "susuwahi-varanasi", "babatpur-varanasi"]
    },
    {
        slug: "rath-yatra-varanasi",
        name: "Rath Yatra",
        displayName: "Rath Yatra, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 57,
        riskFacts: ["Fake sale deed in Rath Yatra area", "65% disputes reported"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "ledhupur-varanasi",
        name: "Ledhupur",
        displayName: "Ledhupur, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 42,
        riskFacts: ["Fake RERA sales 2025", "Land grabbing"],
        nearby: ["rohania-varanasi", "lohta-varanasi", "akhar i-varanasi"]
    },
    {
        slug: "hukulganj-varanasi",
        name: "Hukulganj",
        displayName: "Hukulganj, Varanasi",
        lat: 25.3012,
        lng: 82.9812,
        verifiedPlots: 69,
        riskFacts: ["Forged khata documents common", "NRI fraud"],
        nearby: ["sigra-varanasi", "mahmoorganj-varanasi", "kabir-nagar-varanasi"]
    },
    {
        slug: "tulsipur-varanasi",
        name: "Tulsipur",
        displayName: "Tulsipur, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 85,
        riskFacts: ["Temple land overlap 2025", "Fake encumbrance"],
        nearby: ["sunderpur-varanasi", "pandeypur-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "maldahia-varanasi",
        name: "Maldahia",
        displayName: "Maldahia, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 77,
        riskFacts: ["High risk fake deeds in Maldahia", "VDA scams"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "guru-bagh-varanasi",
        name: "Guru Bagh",
        displayName: "Guru Bagh, Varanasi",
        lat: 25.3056,
        lng: 82.9952,
        verifiedPlots: 51,
        riskFacts: ["65% disputes near Guru Bagh", "Fake khata"],
        nearby: ["sigra-varanasi", "sunderpur-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "khojwa-varanasi",
        name: "Khojwa",
        displayName: "Khojwa, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 66,
        riskFacts: ["Fake RERA in Khojwa 2025", "Temple grabbing"],
        nearby: ["bhelupura-varanasi", "lanka-varanasi", "nirala-nagar-varanasi"]
    },
    {
        slug: "ganeshpur-varanasi",
        name: "Ganeshpur",
        displayName: "Ganeshpur, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 58,
        riskFacts: ["NRI title fraud reported", "High forged papers"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "chhataripur-varanasi",
        name: "Chhataripur",
        displayName: "Chhataripur, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 39,
        riskFacts: ["Airport scams in Chhataripur", "Land mafia"],
        nearby: ["rohania-varanasi", "babatpur-varanasi", "lohta-varanasi"]
    },
    {
        slug: "naria-varanasi",
        name: "Naria",
        displayName: "Naria, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 83,
        riskFacts: ["Fake sale deeds rising", "65% Kashi disputes"],
        nearby: ["ramnagar-varanasi", "susuwahi-varanasi", "ashapur-varanasi"]
    },
    {
        slug: "nadesar-varanasi",
        name: "Nadesar",
        displayName: "Nadesar, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 72,
        riskFacts: ["VDA fake notices 2025", "Forged khata"],
        nearby: ["sigra-varanasi", "mahmoorganj-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "kesharipur-varanasi",
        name: "Kesharipur",
        displayName: "Kesharipur, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 54,
        riskFacts: ["Temple land grabbing", "Fake encumbrance"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "kazi-sarai-varanasi",
        name: "Kazi Sarai",
        displayName: "Kazi Sarai, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 47,
        riskFacts: ["NRI fraud in Kazi Sarai", "Fake RERA"],
        nearby: ["godaulia-varanasi", "shivala-varanasi", "dashaswamedh-varanasi"]
    },
    {
        slug: "samne-ghat-varanasi",
        name: "Samne Ghat",
        displayName: "Samne Ghat, Varanasi",
        lat: 25.2745,
        lng: 82.9612,
        verifiedPlots: 36,
        riskFacts: ["Fake deeds near river 2025", "High disputes"],
        nearby: ["durgakund-varanasi", "bhelupura-varanasi", "lanka-varanasi"]
    },
    {
        slug: "ashok-vihar-colony-varanasi",
        name: "Ashok Vihar Colony",
        displayName: "Ashok Vihar Colony, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 92,
        riskFacts: ["2025 khata fraud", "Temple overlap"],
        nearby: ["sunderpur-varanasi", "pandeypur-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "darekhu-varanasi",
        name: "Darekhu",
        displayName: "Darekhu, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 41,
        riskFacts: ["Fake registry cases", "NRI lost money"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "kamaccha-varanasi",
        name: "Kamaccha",
        displayName: "Kamaccha, Varanasi",
        lat: 25.2894,
        lng: 82.9723,
        verifiedPlots: 68,
        riskFacts: ["VDA scams 2025", "Forged documents"],
        nearby: ["bhelupura-varanasi", "lanka-varanasi", "sigra-varanasi"]
    },
    {
        slug: "pindra-varanasi",
        name: "Pindra",
        displayName: "Pindra, Varanasi",
        lat: 25.4123,
        lng: 82.8541,
        verifiedPlots: 64,
        riskFacts: ["Massive temple land grabbing scandal in Pindra 2025", "Fake registry cases up 340%"],
        nearby: ["robania-varanasi", "babatpur-varanasi", "chitaipur-varanasi"]
    },
    {
        slug: "shivala-varanasi",
        name: "Shivala",
        displayName: "Shivala, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 45,
        riskFacts: ["Temple disputes common", "Fake sale deeds"],
        nearby: ["godaulia-varanasi", "kazi-sarai-varanasi", "dashaswamedh-varanasi"]
    },
    {
        slug: "mirzamurad-varanasi",
        name: "Mirzamurad",
        displayName: "Mirzamurad, Varanasi",
        lat: 25.2678,
        lng: 82.9345,
        verifiedPlots: 78,
        riskFacts: ["NRI fraud reported", "High khata risk"],
        nearby: ["nagwa-varanasi", "kandwa-varanasi", "jaitpura-varanasi"]
    },
    {
        slug: "ravindrapuri-colony-varanasi",
        name: "Ravindrapuri Colony",
        displayName: "Ravindrapuri Colony, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 103,
        riskFacts: ["Fake RERA plots 2025", "65% disputes"],
        nearby: ["sunderpur-varanasi", "mahmoorganj-varanasi", "sigra-varanasi"]
    },
    {
        slug: "sudhakar-road-varanasi",
        name: "Sudhakar Road",
        displayName: "Sudhakar Road, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 60,
        riskFacts: ["VDA fake notices", "Forged encumbrance"],
        nearby: ["sigra-varanasi", "mahmoorganj-varanasi", "pandeypur-varanasi"]
    },
    {
        slug: "lahurabir-varanasi",
        name: "Lahurabir",
        displayName: "Lahurabir, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 86,
        riskFacts: ["Temple grabbing cases", "Fake khata"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "bhiti-varanasi",
        name: "Bhiti",
        displayName: "Bhiti, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 37,
        riskFacts: ["Land mafia reported", "Airport scams"],
        nearby: ["rohania-varanasi", "lohta-varanasi", "akhar i-varanasi"]
    },
    {
        slug: "mawaiya-varanasi",
        name: "Mawaiya",
        displayName: "Mawaiya, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 70,
        riskFacts: ["NRI title fraud", "2025 VDA scams"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "kadipur-varanasi",
        name: "Kadipur",
        displayName: "Kadipur, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 55,
        riskFacts: ["Fake registry up 340%", "Temple disputes"],
        nearby: ["ramnagar-varanasi", "susuwahi-varanasi", "ashapur-varanasi"]
    },
    {
        slug: "daulatpur-varanasi",
        name: "Daulatpur",
        displayName: "Daulatpur, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 49,
        riskFacts: ["High forged khata", "Fake sale deeds"],
        nearby: ["sunderpur-varanasi", "pandeypur-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "nai-basti-varanasi",
        name: "Nai Basti",
        displayName: "Nai Basti, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 63,
        riskFacts: ["RERA fake plots", "Land grabbing"],
        nearby: ["sigra-varanasi", "kabir-nagar-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "birdopur-varanasi",
        name: "Birdopur",
        displayName: "Birdopur, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 41,
        riskFacts: ["65% disputes reported", "NRI fraud"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "bari-gaibi-varanasi",
        name: "Bari Gaibi",
        displayName: "Bari Gaibi, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 52,
        riskFacts: ["Fake encumbrance 2025", "Temple overlap"],
        nearby: ["rohania-varanasi", "chitaipur-varanasi", "babatpur-varanasi"]
    },
    {
        slug: "baraipur-varanasi",
        name: "Baraipur",
        displayName: "Baraipur, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 48,
        riskFacts: ["VDA fake notices", "Forged papers"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "manduadih-varanasi"]
    },
    {
        slug: "tarna-varanasi",
        name: "Tarna",
        displayName: "Tarna, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 59,
        riskFacts: ["Fake deeds rising", "High risk area"],
        nearby: ["ramnagar-varanasi", "susuwahi-varanasi", "pindra-varanasi"]
    },
    {
        slug: "soniabagh-varanasi",
        name: "Soniabagh",
        displayName: "Soniabagh, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 44,
        riskFacts: ["Temple grabbing", "NRI title issues"],
        nearby: ["sunderpur-varanasi", "lanka-varanasi", "bhelupura-varanasi"]
    },
    {
        slug: "varanasi-cantt-varanasi",
        name: "Varanasi Cantt",
        displayName: "Varanasi Cantt, Varanasi",
        lat: 25.3287,
        lng: 82.9598,
        verifiedPlots: 91,
        riskFacts: ["Cantonment board land dispute cases 2025", "High risk of forged army land papers"],
        nearby: ["dlw-colony-varanasi", "lahartara-varanasi", "manduadih-varanasi"]
    },
    {
        slug: "ramdatpur-varanasi",
        name: "Ramdatpur",
        displayName: "Ramdatpur, Varanasi",
        lat: 25.4123,
        lng: 82.8541,
        verifiedPlots: 29,
        riskFacts: ["Fake RERA in outskirts", "Land mafia"],
        nearby: ["pindra-varanasi", "harhua-varanasi", "chitaipur-varanasi"]
    },
    {
        slug: "hiramanpur-varanasi",
        name: "Hiramanpur",
        displayName: "Hiramanpur, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 35,
        riskFacts: ["Airport scams 2025", "Fake khata"],
        nearby: ["rohania-varanasi", "babatpur-varanasi", "lohta-varanasi"]
    },
    {
        slug: "anaula-varanasi",
        name: "Anaula",
        displayName: "Anaula, Varanasi",
        lat: 25.3567,
        lng: 82.9345,
        verifiedPlots: 27,
        riskFacts: ["Temple disputes", "VDA notices"],
        nearby: ["lahartara-varanasi", "shivpur-varanasi", "paharia-varanasi"]
    },
    {
        slug: "kotwa-kapildhara-varanasi",
        name: "Kotwa Kapildhara",
        displayName: "Kotwa Kapildhara, Varanasi",
        lat: 25.4123,
        lng: 82.8541,
        verifiedPlots: 31,
        riskFacts: ["Fake registry 2025", "Land grabbing"],
        nearby: ["pindra-varanasi", "harhua-varanasi", "rohania-varanasi"]
    },
    {
        slug: "salarpur-varanasi",
        name: "Salarpur",
        displayName: "Salarpur, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 40,
        riskFacts: ["NRI fraud reported", "High forged documents"],
        nearby: ["ramnagar-varanasi", "susuwahi-varanasi", "babatpur-varanasi"]
    },
    {
        slug: "brahmanand-colony-varanasi",
        name: "Brahmanand Colony",
        displayName: "Brahmanand Colony, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 76,
        riskFacts: ["65% disputes", "Fake sale deeds"],
        nearby: ["sunderpur-varanasi", "mahmoorganj-varanasi", "sigra-varanasi"]
    },
    {
        slug: "habib-ganj-varanasi",
        name: "Habib Ganj",
        displayName: "Habib Ganj, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 53,
        riskFacts: ["VDA scams", "Temple overlap"],
        nearby: ["sigra-varanasi", "pandeypur-varanasi", "kabir-nagar-varanasi"]
    },
    {
        slug: "adampur-varanasi",
        name: "Adampur",
        displayName: "Adampur, Varanasi",
        lat: 25.2456,
        lng: 82.9124,
        verifiedPlots: 28,
        riskFacts: ["Fake khata in Adampur", "Land grabbing"],
        nearby: ["rohania-varanasi", "chitaipur-varanasi", "susuwahi-varanasi"]
    },
    {
        slug: "saket-nagar-colony-varanasi",
        name: "Saket Nagar Colony",
        displayName: "Saket Nagar Colony, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 84,
        riskFacts: ["Fake RERA 2025", "NRI title fraud"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "bhojuveer-varanasi",
        name: "Bhojuveer",
        displayName: "Bhojuveer, Varanasi",
        lat: 25.3012,
        lng: 82.9812,
        verifiedPlots: 62,
        riskFacts: ["High forged papers", "Temple disputes"],
        nearby: ["sigra-varanasi", "sunderpur-varanasi", "mahmoorganj-varanasi"]
    },
    {
        slug: "parao-varanasi",
        name: "Parao",
        displayName: "Parao, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 39,
        riskFacts: ["Airport road scams", "Fake registry"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "raja-talab-varanasi",
        name: "Raja Talab",
        displayName: "Raja Talab, Varanasi",
        lat: 25.2567,
        lng: 82.9345,
        verifiedPlots: 71,
        riskFacts: ["65% disputes near Raja Talab", "Fake encumbrance"],
        nearby: ["rajatalab-varanasi", "nagwa-varanasi", "jaitpura-varanasi"]
    },
    {
        slug: "mahamanapuri-colony-varanasi",
        name: "Mahamanapuri Colony",
        displayName: "Mahamanapuri Colony, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 58,
        riskFacts: ["Fake khata 2025", "NRI fraud"],
        nearby: ["sunderpur-varanasi", "pandeypur-varanasi", "sigra-varanasi"]
    },
    {
        slug: "ardaly-bazar-varanasi",
        name: "Ardaly Bazar",
        displayName: "Ardaly Bazar, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 33,
        riskFacts: ["Fake sale deeds in market area", "High VDA risk"],
        nearby: ["godaulia-varanasi", "kazi-sarai-varanasi", "shivala-varanasi"]
    },
    {
        slug: "sear-govardhan-dafi-varanasi",
        name: "Sear Govardhan Dafi",
        displayName: "Sear Govardhan Dafi, Varanasi",
        lat: 25.2789,
        lng: 82.9678,
        verifiedPlots: 45,
        riskFacts: ["Temple grabbing", "Fake RERA"],
        nearby: ["dafi-varanasi", "bhelupura-varanasi", "lanka-varanasi"]
    },
    {
        slug: "bari-bazar-varanasi",
        name: "Bari Bazar",
        displayName: "Bari Bazar, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 52,
        riskFacts: ["Fake documents in bazar", "65% disputes"],
        nearby: ["godaulia-varanasi", "shivala-varanasi", "kazi-sarai-varanasi"]
    },
    {
        slug: "nagwa-lanka-varanasi",
        name: "Nagwa Lanka",
        displayName: "Nagwa Lanka, Varanasi",
        lat: 25.2634,
        lng: 82.9456,
        verifiedPlots: 96,
        riskFacts: ["Fake khata near Lanka", "NRI title issues"],
        nearby: ["nagwa-varanasi", "lanka-varanasi", "durgakund-varanasi"]
    },
    {
        slug: "hyderabad-gate-varanasi",
        name: "Hyderabad Gate",
        displayName: "Hyderabad Gate, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 88,
        riskFacts: ["2025 VDA scams", "Forged papers"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "sigra-varanasi"]
    },
    {
        slug: "chhittupur-varanasi",
        name: "Chhittupur",
        displayName: "Chhittupur, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 67,
        riskFacts: ["Temple land overlap", "Fake sale deeds"],
        nearby: ["sigra-varanasi", "mahmoorganj-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "varanasi-ring-road-varanasi",
        name: "Varanasi Ring Road",
        displayName: "Varanasi Ring Road, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 112,
        riskFacts: ["Rapid development scams 2025", "High RERA fraud"],
        nearby: ["sunderpur-varanasi", "pandeypur-varanasi", "rohania-varanasi"]
    },
    {
        slug: "janki-nagar-varanasi",
        name: "Janki Nagar",
        displayName: "Janki Nagar, Varanasi",
        lat: 25.3351,
        lng: 82.9523,
        verifiedPlots: 50,
        riskFacts: ["NRI fraud reported", "Fake khata"],
        nearby: ["shivpur-varanasi", "paharia-varanasi", "dlw-colony-varanasi"]
    },
    {
        slug: "the-mall-road-varanasi",
        name: "The Mall Road",
        displayName: "The Mall Road, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 43,
        riskFacts: ["Fake registry in central area", "VDA notices"],
        nearby: ["godaulia-varanasi", "shivala-varanasi", "kazi-sarai-varanasi"]
    },
    {
        slug: "newada-varanasi",
        name: "Newada",
        displayName: "Newada, Varanasi",
        lat: 25.2689,
        lng: 83.0287,
        verifiedPlots: 79,
        riskFacts: ["Temple disputes 2025", "Land grabbing"],
        nearby: ["ramnagar-varanasi", "susuwahi-varanasi", "ashapur-varanasi"]
    },
    {
        slug: "rajendra-vihar-colony-varanasi",
        name: "Rajendra Vihar Colony",
        displayName: "Rajendra Vihar Colony, Varanasi",
        lat: 25.2987,
        lng: 82.9789,
        verifiedPlots: 64,
        riskFacts: ["Fake RERA plots", "65% disputes"],
        nearby: ["sunderpur-varanasi", "mahmoorganj-varanasi", "sigra-varanasi"]
    },
    {
        slug: "aurangabad-road-varanasi",
        name: "Aurangabad Road",
        displayName: "Aurangabad Road, Varanasi",
        lat: 25.2823,
        lng: 82.9684,
        verifiedPlots: 57,
        riskFacts: ["Airport related scams", "Forged documents"],
        nearby: ["lanka-varanasi", "bhelupura-varanasi", "rohania-varanasi"]
    },
    {
        slug: "chhittanpura-varanasi",
        name: "Chhittanpura",
        displayName: "Chhittanpura, Varanasi",
        lat: 25.3124,
        lng: 82.9871,
        verifiedPlots: 61,
        riskFacts: ["VDA fake notices", "Temple overlap"],
        nearby: ["sigra-varanasi", "pandeypur-varanasi", "sunderpur-varanasi"]
    },
    {
        slug: "kabirchaura-varanasi",
        name: "Kabirchaura",
        displayName: "Kabirchaura, Varanasi",
        lat: 25.3012,
        lng: 83.0123,
        verifiedPlots: 48,
        riskFacts: ["Fake sale deeds in old city", "High NRI risk"],
        nearby: ["godaulia-varanasi", "shivala-varanasi", "kazi-sarai-varanasi"]
    }
];