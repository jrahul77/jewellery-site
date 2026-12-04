import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "jewellery",
  brand: "thrumble.jewellery",
  defaultApiUrl: "http://127.0.0.1:8007",
  frontendPort: 3007,
  navShowcaseLabel: "Live Rates & Catalog",
  theme: {
  "heroBg": "from-[#2A0505] via-[#450A0A] to-[#5C1212]",
  "accentBg": "bg-yellow-600 hover:bg-yellow-700 text-white",
  "accentText": "text-yellow-700",
  "accentSoft": "bg-yellow-50 text-yellow-950 border-yellow-200",
  "badgeDark": "bg-yellow-400/15 text-yellow-200 border-yellow-400/30",
  "surfaceTint": "bg-[#FFFBF2]",
  "primaryHex": "#450A0A",
  "accentHex": "#CA8A04"
},
  inquiryTypes: [
  {
    "value": "bridal_consultation",
    "label": "Private Bridal Showroom Visit"
  },
  {
    "value": "gold_scheme",
    "label": "Monthly Gold Savings Scheme Enrollment"
  },
  {
    "value": "custom_order",
    "label": "Bespoke / Custom Jewellery Order"
  },
  {
    "value": "old_gold_exchange",
    "label": "Old Gold XRF Valuation & Exchange"
  },
  {
    "value": "general",
    "label": "General Showroom Inquiry"
  }
],
  extraFields: [
  {
    "key": "collection_interest",
    "label": "Collection / Metal Preference",
    "placeholder": "e.g., 22K Bridal Gold / Solitaire Diamonds / Gold Scheme"
  },
  {
    "key": "preferred_showroom",
    "label": "Preferred Showroom & Visit Date",
    "placeholder": "e.g., Hughes Road Flagship, Saturday"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Check Live Bullion Rates",
    "desc": "Every day's HQ-approved 24K, 22K, 18K gold and silver rates publish live from our ERP."
  },
  {
    "step": "02",
    "title": "Discover or Commission",
    "desc": "Explore BIS HUID hallmarked designs or commission bespoke bridal artistry with our karigars."
  },
  {
    "step": "03",
    "title": "Transparent Weight & Making",
    "desc": "Inspect net gold weight, stone carats, making charges, and 3% GST clearly before purchase."
  },
  {
    "step": "04",
    "title": "Lifetime Exchange Assurance",
    "desc": "Enjoy certified HUID authenticity, ultrasonic care, and 100% transparent buyback value."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.jewellery",
  "tagline": "BIS Hallmarked Fine Jewellery, Bullion & Atelier ERP",
  "logo_text": "thrumble.jewellery",
  "announcement_bar": "Live 24K / 22K / 18K Gold & Silver Rates Updated Daily \u2022 100% BIS HUID Hallmarked Craftsmanship",
  "announcement_active": true,
  "hero_badge": "BIS HUID Certified \u2022 Live Bullion & Showroom ERP",
  "hero_title": "Heirloom Craftsmanship Meets Transparent Live Bullion Pricing",
  "hero_subtitle": "Track live 24K/22K gold and silver rates straight from our showroom desk, explore fine bridal and everyday collections, and discover monthly Gold Savings Schemes \u2014 powered by thrumble.jewellery ERP.",
  "hero_cta_text": "Book Private Showroom Visit",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "View Live Rates & Catalog",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "BIS HUID Hallmarked",
      "value": "100",
      "suffix": "%"
    },
    {
      "label": "Handcrafted Designs",
      "value": "4,200",
      "suffix": "+"
    },
    {
      "label": "Active Scheme Members",
      "value": "12K",
      "suffix": "+"
    },
    {
      "label": "Legacy of Purity",
      "value": "35",
      "suffix": " Yrs"
    }
  ],
  "features_section_title": "The Gold Standard of Trust & Craftsmanship",
  "features_section_subtitle": "Every carat, HUID hallmark, stone weight, and making charge is tracked transparently inside our Jewellery ERP.",
  "features_json": [
    {
      "title": "Live Showroom Metal Rates",
      "description": "Transparent daily 24K, 22K, 18K Gold, Silver, and Platinum per-gram rates approved at HQ.",
      "icon": "trending-up",
      "badge": "Live Bullion"
    },
    {
      "title": "100% BIS HUID Hallmarking",
      "description": "Every gold piece carries a traceable 6-digit HUID purity code and transparent weight breakup.",
      "icon": "badge-check",
      "badge": "Certified"
    },
    {
      "title": "Certified Solitaire & Diamonds",
      "description": "IGI/GIA certified diamonds with clear 4Cs grading and lifetime upgrade buyback assurance.",
      "icon": "gem",
      "badge": "Diamonds"
    },
    {
      "title": "Monthly Gold Savings Schemes",
      "description": "Disciplined 11-month gold accumulation plans with bonus benefits and zero hidden charges.",
      "icon": "piggy-bank",
      "badge": "Schemes"
    },
    {
      "title": "Zero-Deduction Old Gold Exchange",
      "description": "XRF karatometer purity testing right in front of you with instant valuation toward new designs.",
      "icon": "refresh-cw",
      "badge": "Exchange"
    },
    {
      "title": "Bespoke Bridal Atelier",
      "description": "Custom karigar workshop orders crafted from sketch to CAD and final hallmarking.",
      "icon": "crown",
      "badge": "Custom"
    }
  ],
  "showcase_title": "Live Metal Rates, Fine Collections & Gold Savings Schemes",
  "showcase_subtitle": "Synced directly from our thrumble.jewellery Laravel ERP \u2014 inspect today's approved bullion rates, browse hallmark-certified designs, and explore monthly gold plans.",
  "testimonials_json": [
    {
      "name": "Vasundhara Deshmukh",
      "role": "Bridal Patron",
      "organization": "Pune Flagship Showroom",
      "quote": "Every gram, stone weight, and making charge was itemized clearly on our GST bill \u2014 true transparency.",
      "rating": 5
    },
    {
      "name": "Prakash & Sunita Jain",
      "role": "Gold Scheme Members",
      "organization": "11-Month Suvarna Plan",
      "quote": "Tracking our monthly installments and redeeming at maturity with zero fuss made buying our daughter's wedding gold a joy.",
      "rating": 5
    },
    {
      "name": "Meenakshi Iyer",
      "role": "Custom Order Client",
      "organization": "Temple Heritage Collection",
      "quote": "Their karigars recreated my grandmother's antique necklace design with astonishing delicacy and HUID certification.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the gold and silver rates displayed here updated from your live showroom?",
      "answer": "Yes! The bullion rate ticker pulls the latest approved per-gram rates directly from the Metal Rates module of our thrumble.jewellery ERP."
    },
    {
      "question": "How do I inquire about a custom bridal piece or gold scheme?",
      "answer": "Send us a message via our Contact page with your preferred collection or branch; our showroom concierge receives it directly in the Admin Panel."
    },
    {
      "question": "Do you provide full weight and making-charge transparency?",
      "answer": "Every invoice generated by our ERP itemizes gross weight, net metal weight, purity, live rate, making charges, stone details, and 3% GST."
    },
    {
      "question": "Can I exchange old gold from another jeweller?",
      "answer": "Yes, we test old gold non-destructively via XRF karatometer in your presence and credit 100% of verified gold value."
    }
  ],
  "cta_banner_title": "Experience Purity & Artistry in Person",
  "cta_banner_subtitle": "Book a private bridal consultation, old-gold valuation, or gold savings scheme enrollment at your nearest showroom.",
  "cta_banner_button_text": "Book Showroom Appointment",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.jewellery Atelier",
  "about_subtitle": "Generational jewellery artistry elevated by transparent ERP purity tracking.",
  "about_story": "For over three decades, thrumble.jewellery has celebrated India's finest goldsmithing traditions alongside contemporary diamond minimalism. Powered by our end-to-end Jewellery & Bullion ERP, every ornament is barcoded from workshop manufacturing through BIS hallmark verification to showroom display \u2014 giving every family complete confidence in purity, pricing, and heirloom longevity.",
  "mission": "To uphold absolute purity, fair bullion pricing, and museum-grade craftsmanship across every ornament we create.",
  "vision": "To be the most transparent and trusted fine jewellery destination combining heritage karigari with modern retail assurance.",
  "values_json": [
    {
      "title": "Uncompromising Purity",
      "description": "100% BIS HUID hallmarked gold and independently certified diamonds."
    },
    {
      "title": "Transparent Pricing",
      "description": "Live metal rates and honest making-charge breakdowns on every tag and invoice."
    },
    {
      "title": "Heirloom Craft",
      "description": "Master karigars blending centuries-old artistry with precision finish."
    }
  ],
  "team_json": [
    {
      "name": "Harshvardhan Zaveri",
      "role": "Managing Director",
      "bio": "Third-generation jeweller championing hallmark transparency and ethical gold sourcing."
    },
    {
      "name": "Nandini Kulkarni",
      "role": "Creative Director \u2014 Bridal & Couture",
      "bio": "Leads heirloom bridal design collections and bespoke client commissions."
    },
    {
      "name": "Rameshwar Sonar",
      "role": "Master Karigar & Workshop Head",
      "bio": "30 years perfecting filigree, jadau, and precision diamond setting."
    }
  ],
  "contact_email": "concierge@thrumble-jewellery.com",
  "contact_phone": "+91 22 2345 9922",
  "contact_address": "Flagship Atelier, Zaveri Heritage Arcade, Hughes Road, Mumbai, Maharashtra 400007",
  "business_hours": "Tue \u2013 Sun: 10:30 AM \u2013 8:30 PM IST (Closed Mondays)",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Information We Collect\nWhen you book a showroom appointment, inquire about custom jewellery, or enroll in a gold savings scheme through thrumble.jewellery, we collect your name, contact details, preferred showroom, and (for high-value statutory purchases) PAN/KYC details required under Indian tax law.\n\n## 2. Purpose of Data Use\nYour details are used to schedule private consultations, share design estimates, administer monthly gold savings installments, and issue GST & hallmark warranty documentation.\n\n## 3. Confidentiality & Security\nCustomer purchase histories, wishlists, custom designs, and KYC records are protected inside our role-restricted ERP with full audit logging.\n\n## 4. No Unauthorized Sharing\nWe never sell patron details to third parties. Disclosures are made solely when mandated by tax or anti-money-laundering statutes.\n\n## 5. Contact\nFor privacy assistance, write to concierge@thrumble-jewellery.com.",
  "terms_of_service_content": "## 1. Live Bullion & Indicative Pricing\nGold, silver, and platinum rates displayed on this website reflect the latest approved showroom rates in thrumble.jewellery ERP. Final billing rates are locked at the exact time of showroom invoicing.\n\n## 2. Custom Orders & Workshop Timelines\nBespoke manufacturing orders require design sign-off and an advance deposit; final net weight may vary marginally (+/- 5%) due to handcrafting.\n\n## 3. Gold Savings Schemes\nMonthly installment schedules, bonus eligibility, and maturity redemption rules follow the written Scheme Enrollment Terms provided at signup.\n\n## 4. Buyback & Exchange Policy\nAll BIS HUID hallmarked ornaments sold by us qualify for transparent lifetime exchange and buyback subject to original invoice and purity verification.\n\n## 5. Governing Law\nThese terms are governed by the laws of India, with jurisdiction in Mumbai, Maharashtra.",
  "footer_description": "BIS HUID Hallmarked Fine Jewellery, Certified Diamonds & Bullion Atelier powered by thrumble.jewellery ERP.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/jewellery-erp",
    "twitter": "https://x.com/jewellery_erp",
    "instagram": "https://instagram.com/jewellery.erp"
  },
  "primary_color": "#450A0A",
  "accent_color": "#CA8A04"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "jewellery",
  "stats": {
    "products_count": 4210,
    "categories_count": 16,
    "gold_schemes_count": 6,
    "branches_count": 5,
    "hallmark_records_count": 9850
  },
  "metal_rates": [
    {
      "id": 1,
      "metal_type": "Gold",
      "purity": "24K (999)",
      "rate_per_gram": 8240.0,
      "status": "approved",
      "notes": "Fine Bullion Bar"
    },
    {
      "id": 2,
      "metal_type": "Gold",
      "purity": "22K (916)",
      "rate_per_gram": 7555.0,
      "status": "approved",
      "notes": "BIS Hallmarked Jewellery"
    },
    {
      "id": 3,
      "metal_type": "Gold",
      "purity": "18K (750)",
      "rate_per_gram": 6180.0,
      "status": "approved",
      "notes": "Diamond Studded Mounts"
    },
    {
      "id": 4,
      "metal_type": "Silver",
      "purity": "999 Fine",
      "rate_per_gram": 98.5,
      "status": "approved",
      "notes": "Silverware & Coins"
    },
    {
      "id": 5,
      "metal_type": "Platinum",
      "purity": "PT 950",
      "rate_per_gram": 3420.0,
      "status": "approved",
      "notes": "Solitaire Bands"
    }
  ],
  "categories": [
    {
      "id": 1,
      "name": "Bridal Necklaces",
      "code": "BRD",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 12,
      "gst_rate": 3
    },
    {
      "id": 2,
      "name": "Diamond Solitaires",
      "code": "DIA",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 14,
      "gst_rate": 3
    },
    {
      "id": 3,
      "name": "Temple Heritage",
      "code": "TMP",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 15,
      "gst_rate": 3
    },
    {
      "id": 4,
      "name": "Everyday Bangles & Chains",
      "code": "EVD",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 9,
      "gst_rate": 3
    }
  ],
  "products": [
    {
      "id": 1,
      "sku": "TJ-BRD-001",
      "name": "Maharani Nakshi 22K Bridal Haar",
      "description": "Hand-carved 22K BIS HUID hallmarked temple necklace with ruby cabochons.",
      "category_id": 1,
      "product_type": "Gold Jewellery",
      "metal_type": "Gold",
      "purity": "22K",
      "making_charge_value": 12,
      "gst_rate": 3
    },
    {
      "id": 2,
      "sku": "TJ-DIA-014",
      "name": "Lumi\u00e8re 18K IGI Solitaire Ring",
      "description": "VVS-EF certified natural solitaire set in precision 18K rose gold prongs.",
      "category_id": 2,
      "product_type": "Diamond Jewellery",
      "metal_type": "Gold",
      "purity": "18K",
      "making_charge_value": 14,
      "gst_rate": 3
    },
    {
      "id": 3,
      "sku": "TJ-TMP-022",
      "name": "Kanchipuram Antique Jhumka Pair",
      "description": "Heirloom filigree gold jhumkas with detachable pearl drops.",
      "category_id": 3,
      "product_type": "Gold Jewellery",
      "metal_type": "Gold",
      "purity": "22K",
      "making_charge_value": 13,
      "gst_rate": 3
    },
    {
      "id": 4,
      "sku": "TJ-EVD-089",
      "name": "Milano 22K Diamond-Cut Kada Set",
      "description": "Lightweight everyday stackable gold kadas crafted for comfort.",
      "category_id": 4,
      "product_type": "Gold Jewellery",
      "metal_type": "Gold",
      "purity": "22K",
      "making_charge_value": 9,
      "gst_rate": 3
    }
  ],
  "gold_schemes": [
    {
      "id": 1,
      "scheme_no": "SCH-SUVARNA-11",
      "scheme_name": "Suvarna 11+1 Monthly Gold Plan",
      "monthly_amount": 10000,
      "duration_months": 11,
      "bonus_amount": 10000,
      "status": "active"
    },
    {
      "id": 2,
      "scheme_no": "SCH-BRIDAL-11",
      "scheme_name": "Shubh Vivah Bridal Accumulation",
      "monthly_amount": 25000,
      "duration_months": 11,
      "bonus_amount": 25000,
      "status": "active"
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "Hughes Road Flagship Atelier",
      "code": "MUM-HQ",
      "city": "Mumbai",
      "state": "Maharashtra",
      "phone": "+91 22 2345 9922",
      "is_head_office": true
    },
    {
      "id": 2,
      "name": "Jayanagar Heritage Showroom",
      "code": "BLR-01",
      "city": "Bengaluru",
      "state": "Karnataka",
      "phone": "+91 80 2664 8811",
      "is_head_office": false
    }
  ]
};
