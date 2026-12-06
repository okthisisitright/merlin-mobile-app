# Merlin Life Care — Official Mobile Application

> **Commercial-Grade Poultry Healthcare & Veterinary Pharmaceutical Platform**  
> Built with **React Native**, **Expo (SDK 58)**, **TypeScript**, and **Expo Router**. Designed according to the Google Stitch *"Agri-Clinical Pure"* visual specification.

---

## 🌟 Executive Overview

**Merlin Life Care** is a leading poultry pharmaceutical and animal healthcare company headquartered in Multan, Pakistan. This application provides commercial poultry farmers, farm managers, and veterinary consultants across Pakistan with:

- Official 12-product pharmaceutical catalog with real brochure compositions and indications
- Data-driven poultry medicine formulary and flock dosage calculator
- Bilingual technical FAQ platform with authentic Urdu and English text
- Field advisories, company milestones, and veterinary disease alerts
- Direct technical inquiry channels with official Merlin Life Care executives

---

## 📱 Tech Stack & Libraries

- **Framework**: React Native 0.88.1 with Expo SDK 58 (Android-first architecture)
- **Routing**: Expo Router v5 (typed file-based routing)
- **Language**: TypeScript 6.0 in strict mode
- **UI & Graphics**: `expo-image`, `@expo/vector-icons` (MaterialIcons, Feather, Ionicons), `react-native-safe-area-context`
- **Feedback & Linking**: `expo-haptics`, `expo-linking`, `expo-status-bar`
- **Design Tokens**: Custom modular system (`src/theme/`) replicating Google Stitch *Agri-Clinical Pure*

---

## 🎨 Design System ("Agri-Clinical Pure")

Extracted directly from Google Stitch prototypes into scalable, strongly typed tokens in `src/theme/`:

| Token Category | Values & Description |
|---|---|
| **Colors** | Primary Sage/Olive (`#7A9A2E`, `#4A6400`), Slate-Indigo (`#40448E`, `#2E3164`), Surface Sage (`#F8FAF2`, `#EEF7DB`, `#DDE6CA`), Text On-Surface (`#161E0D`) |
| **Typography** | Precise weights (Bold, SemiBold, Medium, Regular) with calibrated line-heights for Latin and Urdu scripts |
| **Elevations** | 4-tier soft elevation tokens (`shadows.card`, `shadows.modal`, `shadows.button`) matching Stitch elevation cards |
| **Radii** | Consistent border radiuses from 4px (`xs`) to 9999px (`full`) for pill chips and cards |
| **Spacing** | 4px-grid system (`xs: 4`, `sm: 8`, `md: 12`, `lg: 16`, `xl: 20`, `xxl: 24`, `xxxl: 32`) |

---

## 🚀 Key Features & Modules

### 1. Branded Launch Experience (`app/index.tsx`)
- High-fidelity visual startup featuring the official Merlin Life Care logo with animated bioluminescent glow.
- Status progress counter transitioning seamlessly into the main dashboard without artificial delays.

### 2. Clinical Home Dashboard (`app/(tabs)/home.tsx`)
- Top branding bar with live sync badge and direct WhatsApp consultation action.
- Interactive multi-card banner carousel highlighting core company values and seasonal disease alerts.
- Quick action pills for fast navigation to Catalog, Dosage Calculator, Urdu FAQ, and Technical Support.
- Featured products carousel with pack size badges and immediate order hooks.
- Poultry solution shortcuts (Respiratory, Immunity, Gut Health, Osmoregulation).
- Latest company milestone card with thumbnail and excerpt.
- Emergency consultation callout with direct helpline link.

### 3. Product Catalog & Smart Search (`app/(tabs)/products.tsx`)
- Covers all 12 public commercial formulations:
  1. **Immunit Z** (Advanced Immunomodulator & Organic Zinc Complex)
  2. **CRD Mint** (Bronchodilator & Respiratory Relief with Essential Oils)
  3. **MLC 100** (High-Potency Veterinary Electrolyte & Osmoregulator)
  4. **Acido Forte** (Synergistic Liquid Acidifier & Gut Health Stabilizer)
  5. **Topvit** (Comprehensive Multivitamin & Amino Acid Premix)
  6. **Renoguard Flush** (Renal Detoxifier & Uric Acid Eliminator)
  7. **Task 1** (High-Efficacy Broad-Spectrum Antibacterial)
  8. **Merlin Fix** (Broad-Spectrum Multi-Mycotoxin Binder)
  9. **Frost** (Heat Stress & Thermal Shock Alleviator)
  10. **CS Guard 20** (Coccidiosis & Secondary Enteritis Shield)
  11. **MLC 360** (Full-Spectrum Performance Enhancer & Tonic)
  12. **Vital Frame** (Organic Bone Matrix & Shell Calcification Catalyst)
- Instant multi-field search (by product name, indication, active ingredient, or category).
- Category filter chips (All, Respiratory, Immunity, Gut Health, Renal & Detox, Vitamins, Heat Stress).
- Toggle between card view and compact list view.

### 4. Interactive Product Dossier (`app/products/[slug].tsx`)
- High-resolution product showcase with category pill and pack sizes selector.
- 4-tab clinical breakdown:
  - **Overview**: Indications, administration routes, and withdrawal guidelines.
  - **Active Ingredients**: Real quantitative composition table (per liter/kg) extracted from official laboratory brochures.
  - **Dosage Guide**: Recommended preventive and curative dilution ratios.
  - **Benefits**: Clinical advantages for broiler and layer performance.
- Direct WhatsApp commercial inquiry with pre-filled product name.
- Native datasheet share action.

### 5. Data-Driven Poultry Medicine Calculator (`app/(tabs)/calculator.tsx`, `app/calculator-result.tsx`)
- **Strict Clinical Governance**: Employs zero fabricated dosing logic. Powered by manufacturer-approved rules in `src/data/calculatorRules.ts` and evaluated by `src/services/calculatorEngine.ts`.
- **Step 1**: Select poultry clinical condition (Respiratory/CRD, Immunosuppression/Post-Vaccination, Heat Stress, Gout/Renal Dysfunction, Gut Dysbiosis, Coccidiosis, Electrolyte Depletion, Skeletal Weakness).
- **Step 2**: Configure flock telemetry (bird count, average bird weight, automated water consumption estimate based on temperature, administration route, and course duration).
- **Dosage Summary Screen**:
  - Primary recommended medication and alternative supportive therapy.
  - Daily dosage volume (mL or g) and estimated total course quantity.
  - Active ingredient reference.
  - Prominent veterinary disclaimer emphasizing consultation with licensed professionals.
  - One-tap WhatsApp or phone order button with Dr. Ashar Raza Khan.

### 6. Bilingual FAQ with RTL Urdu Support (`app/faq.tsx`)
- Full English and authentic Urdu (Nastaliq alignment with proper RTL text flow).
- Accordion expand/collapse with haptic feedback.
- Instant search filter and category chips (General, Dosage, Storage, Broiler Health).

### 7. Company Updates & Advisories (`app/(tabs)/updates.tsx`, `app/updates/[id].tsx`)
- Chronological news feed covering product launches, seminars, and technical poultry alerts.
- Dedicated reading view with key takeaways, publication date, and sharing capabilities.

### 8. About, Leadership & Strict Contact Compliance (`app/about.tsx`, `app/team.tsx`, `app/contact.tsx`)
- **Compliance Boundary**: Respects strict corporate privacy protocols:
  - **Dr. Ashar Raza Khan** (B.D.M. National): Fully contactable via phone (`+92 300 7387789`) and WhatsApp.
  - **Multan Head Office Landline**: Contactable via phone (`+92 61 2276967`).
  - **Senior Executives** (Dr. Asif Waseem, Hassan Khan): Displayed in leadership profiles with professional photographs, but **NO personal phone numbers, emails, or direct contact buttons** are exposed.
- Form validation for consultation inquiries with graceful offline caching simulation.

---

## 📂 Project Architecture

```
merlin-try/
├── app/                              # Expo Router Routes
│   ├── _layout.tsx                   # Root navigation stack & safe areas
│   ├── index.tsx                     # Branded splash & entry transition
│   ├── (tabs)/                       # 5 Bottom Tabs
│   │   ├── _layout.tsx               # Tab bar with active pill indicators
│   │   ├── home.tsx                  # Dashboard & carousel
│   │   ├── products.tsx              # Searchable product catalog
│   │   ├── calculator.tsx            # 2-step formulary calculator
│   │   ├── updates.tsx               # News & advisories feed
│   │   └── more.tsx                  # Resource index & corporate menu
│   ├── products/
│   │   └── [slug].tsx                # Detailed product dossier
│   ├── updates/
│   │   └── [id].tsx                  # Update & article reader
│   ├── calculator-result.tsx         # Calculated dosage recommendation
│   ├── faq.tsx                       # Bilingual FAQ with RTL Urdu
│   ├── about.tsx                     # Company profile & coordinates
│   ├── team.tsx                      # Leadership & technical team
│   └── contact.tsx                   # Consultation form & hotlines
│
├── src/
│   ├── theme/                        # Design tokens (colors, typography, spacing, radius, shadows)
│   ├── types/                        # TypeScript definitions (product, calculator, update, faq, etc.)
│   ├── data/                         # Verified datasets (12 products, 8 conditions, FAQs, team)
│   ├── services/                     # Business logic (calculatorEngine, linkingService, contactService)
│   ├── hooks/                        # Custom hooks (useHaptics, useProductSearch, useFAQSearch)
│   └── components/                   # Reusable atomic UI components
│       ├── common/                   # AppHeader, Button, Badge, FormField, SearchBar, etc.
│       ├── product/                  # ProductCard, ProductMiniCard, PackSizeSelector, etc.
│       ├── calculator/               # ProblemCard, FlockParameterCard, DosageMetricCard, etc.
│       ├── faq/                      # LanguageToggle, FAQAccordionItem (RTL)
│       └── updates/                  # UpdateCard, LeadershipCard, ContactActionCard
│
└── assets/
    ├── imgs/                         # Executive portraits (Dr. Ashar, Dr. Asif, Hassan Khan)
    ├── products/                     # Product packshot webp assets (12 products)
    └── stitch_merlin_life_care_app/  # Source Stitch UI mockups
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn
- Expo Go app on an Android device or Android Studio Emulator

### 1. Install Dependencies
```bash
npm install
```

### 2. Type Check Codebase
```bash
npx tsc --noEmit
```
*(Runs with 0 errors against strict TypeScript definitions)*

### 3. Start Expo Development Server
```bash
npx expo start
```

### 4. Run on Android
Press `a` in the terminal or scan the QR code using the **Expo Go** app on your Android device.

---

## 🔒 Clinical Disclaimer

All product dosages, dilution ratios, and administration recommendations are sourced directly from Merlin Life Care laboratory specifications and published product datasheets. This application is an informational tool and formulary guide; it does not replace diagnosis and prescription by a licensed veterinary doctor.

---

© 2026 Merlin Life Care. All Rights Reserved. Multan, Punjab, Pakistan.
