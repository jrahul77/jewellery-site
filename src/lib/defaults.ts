import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Jewellery";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "jewellery",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8007",
  frontendPort: 3007,
  navShowcaseLabel: "Live Rates & Catalog",
  theme: {
  "heroBg": "from-[#091713] via-[#0F241D] to-[#091713]",
  "accentBg": "bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713]",
  "accentText": "text-[#C9A24B]",
  "accentSoft": "bg-[#FBF9F3] text-[#091713] border-[#C9A24B]/40",
  "badgeDark": "bg-[#C9A24B]/10 text-[#E8D5A3] border-[#C9A24B]/40",
  "surfaceTint": "bg-[#FBF9F3]",
  "primaryHex": "#091713",
  "accentHex": "#C9A24B"
},
  inquiryTypes: [
  {
    "value": "bridal_consultation",
    "label": "Private Bridal & Engagement Salon Visit"
  },
  {
    "value": "gold_scheme",
    "label": "Atelier Gold & Bridal Vault Plan Enrollment"
  },
  {
    "value": "custom_order",
    "label": "Bespoke / Custom High Jewellery Commission"
  },
  {
    "value": "old_gold_exchange",
    "label": "Precious Metal XRF Appraisal & Trade-In"
  },
  {
    "value": "general",
    "label": "General Salon Inquiry"
  }
],
  extraFields: [
  {
    "key": "collection_interest",
    "label": "Collection / Metal Preference",
    "placeholder": "e.g., GIA Solitaire Diamonds / 18K Fine Gold / Bridal Vault Plan"
  },
  {
    "key": "preferred_showroom",
    "label": "Preferred Salon & Visit Date",
    "placeholder": "e.g., Fifth Avenue Flagship NY, Saturday"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Check Live Bullion Rates",
    "desc": "Daily HQ-approved 24K, 18K, and 14K gold, platinum, and silver USD rates publish live from our ERP."
  },
  {
    "step": "02",
    "title": "Discover or Commission",
    "desc": "Explore GIA-certified diamonds and 18K/24K fine gold designs or commission bespoke bridal artistry with our master bench jewellers."
  },
  {
    "step": "03",
    "title": "Transparent Weight & Craft",
    "desc": "Inspect net precious metal weight, GIA diamond grading, craftsmanship fees, and applicable sales tax clearly before purchase."
  },
  {
    "step": "04",
    "title": "Lifetime Trade-In Assurance",
    "desc": "Enjoy GIA & assay certification, complimentary ultrasonic care, and 100% transparent lifetime upgrade value."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "GIA-Certified Fine Jewellery, Bullion & Atelier ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "Live 24K / 18K / 14K Gold & Platinum Rates Updated Daily \u2022 100% GIA-Certified Diamonds & Assayed Fine Gold",
  "announcement_active": true,
  "hero_badge": "GIA Certified \u2022 Live Bullion & Flagship Salon ERP",
  "hero_title": "Heirloom Craftsmanship Meets Transparent Live Bullion Pricing",
  "hero_subtitle": `Track live 24K/18K gold, platinum, and silver rates in USD straight from our Fifth Avenue desk, explore GIA-certified bridal and high jewellery collections, and discover our Atelier Gold & Bridal Vault Plan \u2014 powered by ${BRAND_LOGO_TEXT} ERP.`,
  "hero_cta_text": "Book Private Salon Visit",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "View Live Rates & Catalog",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "GIA & Assay Certified",
      "value": "100",
      "suffix": "%"
    },
    {
      "label": "Handcrafted Designs",
      "value": "4,200",
      "suffix": "+"
    },
    {
      "label": "Active Vault Members",
      "value": "12K",
      "suffix": "+"
    },
    {
      "label": "Legacy of Craft",
      "value": "35",
      "suffix": " Yrs"
    }
  ],
  "features_section_title": "The Gold Standard of Trust & Craftsmanship",
  "features_section_subtitle": "Every carat, GIA grading report, precious metal gram, and craftsmanship fee is tracked transparently inside our Jewellery ERP.",
  "features_json": [
    {
      "title": "Live Salon Metal Rates",
      "description": "Transparent daily 24K, 18K, 14K Gold, Silver, and Platinum per-gram USD rates approved at HQ.",
      "icon": "trending-up",
      "badge": "Live Bullion"
    },
    {
      "title": "100% GIA & Assay Certification",
      "description": "Every diamond is GIA-graded and every gold or platinum mount carries a traceable assay certificate and weight breakdown.",
      "icon": "badge-check",
      "badge": "Certified"
    },
    {
      "title": "Certified Solitaire & High Jewellery",
      "description": "GIA-certified natural diamonds with complete 4Cs provenance and lifetime upgrade trade-in assurance.",
      "icon": "gem",
      "badge": "Diamonds"
    },
    {
      "title": "Atelier Gold & Bridal Vault Plan",
      "description": "Disciplined 11+1 monthly accumulation plans in USD with a complimentary 12th-month maison bonus and zero hidden fees.",
      "icon": "piggy-bank",
      "badge": "Vault Plans"
    },
    {
      "title": "Zero-Deduction Metal Trade-In",
      "description": "Non-destructive XRF spectrometer purity testing right before your eyes with instant USD credit toward new designs.",
      "icon": "refresh-cw",
      "badge": "Trade-In"
    },
    {
      "title": "Bespoke Bridal Atelier",
      "description": "Custom master-bench commissions crafted from hand sketch and 3D CAD to final diamond setting and assay.",
      "icon": "crown",
      "badge": "Bespoke"
    }
  ],
  "showcase_title": "Live Metal Rates, Fine Collections & Atelier Vault Plans",
  "showcase_subtitle": `Synced directly from our ${BRAND_LOGO_TEXT} Laravel ERP \u2014 inspect today's approved USD bullion rates, browse GIA-certified designs, and explore monthly 11+1 plans.`,
  "testimonials_json": [
    {
      "name": "Eleanor Hughes",
      "role": "Bridal Patron",
      "organization": "Fifth Avenue Flagship, NY",
      "quote": "Every gram, GIA diamond specification, and craftsmanship fee was itemized clearly on our appraisal and invoice \u2014 true transparency.",
      "rating": 5
    },
    {
      "name": "Graham & Olivia Spencer",
      "role": "Vault Plan Members",
      "organization": "11+1 Atelier Bridal Vault",
      "quote": "Tracking our monthly USD contributions and redeeming our 12th-month bonus made commissioning our anniversary diamond suite effortless.",
      "rating": 5
    },
    {
      "name": "Natalie Ross",
      "role": "Bespoke Commission Client",
      "organization": "Beverly Hills Salon, CA",
      "quote": "Their master bench jewellers reimagined my grandmother's heirloom emerald into an 18K platinum-prong pendant with breathtaking precision.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the gold and platinum rates displayed here updated from your live salon?",
      "answer": `Yes! The bullion rate ticker pulls the latest approved USD per-gram rates directly from the Metal Rates module of our ${BRAND_LOGO_TEXT} ERP.`
    },
    {
      "question": "How do I inquire about a bespoke engagement ring or Vault Plan?",
      "answer": "Send us a message via our Contact page with your preferred collection or salon; our Fifth Avenue or Beverly Hills concierge receives it directly in the Admin Panel."
    },
    {
      "question": "Do you provide full weight and craftsmanship-fee transparency?",
      "answer": "Every invoice generated by our ERP itemizes gross weight, net metal weight, purity, live USD rate, craftsmanship charges, GIA stone details, and applicable state sales tax."
    },
    {
      "question": "Can I trade in estate gold or diamonds from another jeweller?",
      "answer": "Yes, we test precious metals non-destructively via XRF spectrometer in your presence and credit 100% of verified USD metal value toward your new piece."
    }
  ],
  "cta_banner_title": "Experience Purity & Artistry in Person",
  "cta_banner_subtitle": "Book a private bridal consultation, precious metal appraisal, or Atelier Vault Plan enrollment at our New York or Beverly Hills salons.",
  "cta_banner_button_text": "Book Salon Appointment",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT} Atelier`,
  "about_subtitle": "Generational fine jewellery artistry elevated by transparent ERP provenance tracking.",
  "about_story": `For over three decades, ${BRAND_LOGO_TEXT} has united European high-jewellery heritage with contemporary American luxury minimalism. Powered by our end-to-end Jewellery & Bullion ERP, every creation is serialized from bench fabrication through GIA grading and assay verification to salon display \u2014 giving every patron complete confidence in provenance, USD pricing, and heirloom longevity.`,
  "mission": "To uphold absolute purity, fair live bullion pricing, and museum-grade craftsmanship across every piece we create.",
  "vision": "To be the most transparent and trusted fine jewellery maison combining master bench craftsmanship with modern retail assurance.",
  "values_json": [
    {
      "title": "Uncompromising Provenance",
      "description": "100% assayed 18K/24K fine gold, PT950 platinum, and GIA-certified diamonds."
    },
    {
      "title": "Transparent USD Pricing",
      "description": "Live bullion rates and honest craftsmanship breakdowns on every tag and invoice."
    },
    {
      "title": "Heirloom Craft",
      "description": "Master bench jewellers blending timeless hand-forging with micro-pav\u00e9 precision."
    }
  ],
  "team_json": [
    {
      "name": "Philip Thornton",
      "role": "Managing Director",
      "bio": "Third-generation diamantaire championing ethical gold sourcing and GIA provenance transparency."
    },
    {
      "name": "Camille Barrett",
      "role": "Creative Director \u2014 Bridal & High Jewellery",
      "bio": "Leads bespoke engagement commissions and seasonal Fifth Avenue couture collections."
    },
    {
      "name": "Andrew Palmer",
      "role": "Master Bench Jeweller & Workshop Head",
      "bio": "30 years perfecting hand-engraving, platinum fabrication, and precision solitaire setting."
    }
  ],
  "contact_email": "concierge@thrumble-jewellery.com",
  "contact_phone": "+1 (212) 555-0194",
  "contact_address": "Flagship Salon, 742 Fifth Avenue, Suite 400, New York, NY 10019",
  "business_hours": "Tue \u2013 Sun: 10:00 AM \u2013 7:00 PM EST (Closed Mondays)",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Information We Collect\nWhen you book a salon appointment, commission bespoke jewellery, or enroll in an Atelier Vault Plan through ${BRAND_LOGO_TEXT}, we collect your name, contact details, preferred salon, and (for qualifying high-value transactions) identification details required under US federal anti-money-laundering regulations.\n\n## 2. Purpose of Data Use\nYour details are used to schedule private consultations, share design estimates, administer monthly Vault Plan contributions, and issue GIA certificates, appraisals, and sales tax receipts.\n\n## 3. Confidentiality & Security\nPatron purchase histories, wishlists, bespoke CAD files, and compliance records are protected inside our role-restricted ERP with full audit logging in accordance with US privacy standards, including the CCPA and New York SHIELD Act.\n\n## 4. No Unauthorized Sharing\nWe never sell patron details to third parties. Disclosures are made solely when mandated by applicable US federal or state law.\n\n## 5. Contact\nFor privacy assistance or data access requests, write to concierge@thrumble-jewellery.com.`,
  "terms_of_service_content": `## 1. Live Bullion & Indicative Pricing\nGold, silver, and platinum rates displayed on this website reflect the latest approved USD salon rates in ${BRAND_LOGO_TEXT} ERP. Final billing rates are locked at the exact time of salon invoicing.\n\n## 2. Bespoke Commissions & Atelier Timelines\nCustom manufacturing orders require CAD sign-off and an advance deposit; final net metal weight may vary marginally (+/- 5%) due to hand-forging and stone setting.\n\n## 3. Atelier Gold & Bridal Vault Plans\nMonthly USD contribution schedules, 12th-month bonus eligibility, and maturity redemption rules follow the written Vault Enrollment Agreement provided at signup.\n\n## 4. Trade-In & Lifetime Upgrade Policy\nAll GIA-certified diamonds and assayed precious metal pieces sold by us qualify for transparent lifetime upgrade and trade-in subject to original invoice and verification.\n\n## 5. Governing Law\nThese terms are governed by the laws of the State of New York, USA, with exclusive jurisdiction in New York County, NY.`,
  "footer_description": `GIA-Certified Diamonds, 18K & 24K Fine Gold & Bullion Atelier powered by ${BRAND_LOGO_TEXT} ERP.`,
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/jewellery-erp",
    "twitter": "https://x.com/jewellery_erp",
    "instagram": "https://instagram.com/jewellery.erp"
  },
  "primary_color": "#091713",
  "accent_color": "#C9A24B"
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
      "rate_per_gram": 88.25,
      "status": "approved",
      "notes": "Fine Bullion Bar (~$2,745/oz)"
    },
    {
      "id": 2,
      "metal_type": "Gold",
      "purity": "22K (916)",
      "rate_per_gram": 80.90,
      "status": "approved",
      "notes": "Assayed Fine Gold"
    },
    {
      "id": 3,
      "metal_type": "Gold",
      "purity": "18K (750)",
      "rate_per_gram": 66.20,
      "status": "approved",
      "notes": "High Jewellery & Diamond Mounts"
    },
    {
      "id": 4,
      "metal_type": "Silver",
      "purity": "999 Fine",
      "rate_per_gram": 1.05,
      "status": "approved",
      "notes": "Fine Bullion & Hollowware"
    },
    {
      "id": 5,
      "metal_type": "Platinum",
      "purity": "PT 950",
      "rate_per_gram": 34.50,
      "status": "approved",
      "notes": "Solitaire & Bridal Bands"
    }
  ],
  "categories": [
    {
      "id": 1,
      "name": "Bridal & Engagement",
      "code": "BRD",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 12,
      "gst_rate": 8.875
    },
    {
      "id": 2,
      "name": "GIA Diamond Solitaires",
      "code": "DIA",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 14,
      "gst_rate": 8.875
    },
    {
      "id": 3,
      "name": "High Jewellery Suites",
      "code": "HJL",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 15,
      "gst_rate": 8.875
    },
    {
      "id": 4,
      "name": "Everyday 18K Fine Gold",
      "code": "EVD",
      "default_making_charge_type": "percentage",
      "default_making_charge_value": 9,
      "gst_rate": 8.875
    }
  ],
  "products": [
    {
      "id": 1,
      "sku": "TJ-BRD-001",
      "name": "Fifth Avenue 18K Pav\u00e9 Bridal Collar",
      "description": "Hand-set 18K yellow gold articulated collar with GIA-certified marquise diamonds ($14,800 est.).",
      "category_id": 1,
      "product_type": "Gold Jewellery",
      "metal_type": "Gold",
      "purity": "18K",
      "making_charge_value": 12,
      "gst_rate": 8.875
    },
    {
      "id": 2,
      "sku": "TJ-DIA-014",
      "name": "Lumi\u00e8re 2.0ct GIA Solitaire Ring",
      "description": "VVS1-D certified natural emerald-cut solitaire set in precision 18K rose gold & platinum prongs ($18,500 est.).",
      "category_id": 2,
      "product_type": "Diamond Jewellery",
      "metal_type": "Gold",
      "purity": "18K",
      "making_charge_value": 14,
      "gst_rate": 8.875
    },
    {
      "id": 3,
      "sku": "TJ-HJL-022",
      "name": "Beverly Emerald & Diamond Drop Earrings",
      "description": "Heirloom micro-pav\u00e9 18K white gold chandelier earrings with detachable emerald drops ($9,200 est.).",
      "category_id": 3,
      "product_type": "High Jewellery",
      "metal_type": "Gold",
      "purity": "18K",
      "making_charge_value": 13,
      "gst_rate": 8.875
    },
    {
      "id": 4,
      "sku": "TJ-EVD-089",
      "name": "Madison 18K Diamond-Cut Tennis Bracelet",
      "description": "Stackable everyday 18K solid gold tennis bracelet crafted for effortless wear ($2,400 est.).",
      "category_id": 4,
      "product_type": "Gold Jewellery",
      "metal_type": "Gold",
      "purity": "18K",
      "making_charge_value": 9,
      "gst_rate": 8.875
    }
  ],
  "gold_schemes": [
    {
      "id": 1,
      "scheme_no": "VAULT-GOLD-11",
      "scheme_name": "Atelier 11+1 Monthly Gold Vault Plan",
      "monthly_amount": 500,
      "duration_months": 11,
      "bonus_amount": 500,
      "status": "active"
    },
    {
      "id": 2,
      "scheme_no": "VAULT-BRIDAL-11",
      "scheme_name": "Fifth Avenue Bridal Accumulation Plan",
      "monthly_amount": 1500,
      "duration_months": 11,
      "bonus_amount": 1500,
      "status": "active"
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "Fifth Avenue Flagship Salon",
      "code": "NYC-HQ",
      "city": "New York",
      "state": "NY",
      "phone": "+1 (212) 555-0194",
      "is_head_office": true
    },
    {
      "id": 2,
      "name": "Rodeo Drive Beverly Hills Salon",
      "code": "LA-01",
      "city": "Beverly Hills",
      "state": "CA",
      "phone": "+1 (310) 555-0148",
      "is_head_office": false
    }
  ]
};
