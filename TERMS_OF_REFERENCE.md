# Terms of Reference  
## Official Website — Vysota 1375

**Project:** Premium hospitality website for the Vysota 1375 complex  
**Location:** Dargavs, Republic of North Ossetia–Alania, Russia  
**Reference site:** [Grand Hotel Zermatterhof](https://www.zermatterhof.ch/?lang=en)  
**Document version:** 1.0  
**Date:** 16 June 2026  

---

## 1. Purpose and Objectives

### 1.1 Purpose

Develop an official website for **Vysota 1375** — a premium hospitality complex in the North Caucasus — that presents the property, its atmosphere, and the surrounding region as a single, immersive digital experience.

### 1.2 Primary Objectives

| Objective | Description |
|-----------|-------------|
| **Complete presentation** | The homepage must answer all essential guest questions without requiring navigation to multiple pages. |
| **Inspire, not catalogue** | Communicate the spirit of the place and the region through imagery, narrative, and atmosphere — not through lists of services. |
| **Drive bookings** | Provide continuous, frictionless access to the booking flow from any point on the site. |
| **Position the brand** | Establish Vysota 1375 as a luxury, minimalist destination rooted in Ossetian landscape and culture. |
| **Showcase the region** | Inspire guests to explore iconic Ossetian landmarks accessible during their stay. |

### 1.3 Key Difference from Reference Site

The Zermatterhof website dedicates a section to the **history of the hotel**. For Vysota 1375, this role is fulfilled by an **inspiring section on Ossetia's key attractions** — showing guests the unique places they can visit during their stay, rather than recounting the property's own history.

---

## 2. Reference Model: Grand Hotel Zermatterhof

The Zermatterhof site serves as a structural and experiential reference, not a visual copy.

### 2.1 Elements to Adopt

- **Hero screen** with full-screen photography and/or video, optionally with a subtle slider.
- **Single-page narrative flow** — after the hero, all primary content is revealed sequentially through vertical scroll.
- **Sticky booking bar** — always accessible while scrolling; guests can initiate a reservation from any section.
- **Minimal chrome** — restrained navigation, few buttons, no visual clutter.
- **Editorial tone** — long-form copy paired with large imagery; sections feel like chapters in a story.
- **Premium restraint** — calm animations, generous whitespace, typography-led layout.

### 2.2 Elements to Adapt

| Zermatterhof | Vysota 1375 |
|--------------|-------------|
| Hotel history section | **Beyond Vysota 1375** — regional attractions |
| Alpine / Matterhorn context | Caucasus mountains, Dargavs, Ossetian heritage |
| Multiple restaurant sub-pages | Restaurant presented as one editorial block on the homepage |
| Swiss luxury aesthetic | Light, minimalist luxury with Caucasian cultural resonance |

---

## 3. Design Principles

### 3.1 Visual Language

- **Light background, dark text** — warm off-white or ivory base (#F8F6F2 – #FAFAF8 range); primary text in deep charcoal or near-black (#1A1A1A – #2C2C2C).
- **Full-screen media** — photography and video occupy the full viewport width; minimum section height of 80–100vh for hero and key narrative blocks.
- **Luxurious minimalism** — every element must earn its place; no decorative UI, badges, icons, or promotional banners unless essential.
- **Premium typography** — a refined serif for headings (editorial, heritage feel) paired with a clean sans-serif for body text and UI. Generous line-height, restrained type scale, ample letter-spacing on labels and navigation.
- **Calm animation** — slow fades, gentle parallax, subtle scroll-triggered reveals. No bounce, flash, or auto-playing sound. Motion duration: 400–800 ms; easing: ease-out or custom cubic-bezier. Respect `prefers-reduced-motion`.

### 3.2 Photography and Video

- High-resolution landscape imagery: mountains, mist, stone architecture, interiors, food, and regional landmarks.
- Video: ambient loops (landscape, atmosphere) on the hero; no talking-head or promotional clips.
- Colour grading: natural, slightly desaturated; consistent tone across all assets.
- No stock photography that contradicts the authentic Ossetian setting.

### 3.3 What to Avoid

- Service grids with icon lists (Wi-Fi, parking, minibar, etc.)
- Pop-ups, chat widgets, cookie banners that dominate the screen
- Aggressive CTAs ("Book now!", countdown timers, discount badges)
- Dense navigation menus with 10+ items
- Carousel-heavy layouts with multiple competing messages per screen

---

## 4. Information Architecture

### 4.1 Site Structure Overview

The site is built around a **single long-form homepage** as the primary presentation. Supplementary pages are minimal and functional only.

```
Homepage (primary — complete presentation)
├── Hero
├── Sticky Booking Bar (persistent)
├── Accommodation
├── Restaurant
├── Beyond Vysota 1375
├── About the Complex
├── Reviews
└── Contact

Supplementary (minimal)
├── Booking flow / engine (integrated or linked)
├── Privacy Policy
├── Legal / Terms of Use
└── [Optional] Press / Media kit
```

### 4.2 Navigation

- **Header:** Logo, discreet anchor links to homepage sections, language toggle (RU / EN), phone number.
- **No multi-level menus** on the homepage.
- Anchor links scroll smoothly to sections; active section indicated subtly in the header on scroll.
- Footer: repeat key links, legal pages, social media (if applicable), contact details.

---

## 5. Homepage Sections — Detailed Requirements

Sections appear in the following order. Each section is a self-contained editorial block.

---

### 5.1 Hero (First Screen)

**Purpose:** Immediate emotional impact; establish place, altitude, and atmosphere.

| Element | Requirement |
|---------|-------------|
| Media | Full-viewport video background and/or image slider (2–4 slides maximum). Autoplay muted video with fallback still image. |
| Overlay | Subtle dark or light gradient to ensure logo and tagline legibility. |
| Content | Logo or wordmark "Vysota 1375"; one-line tagline (e.g. altitude reference, location); optional scroll indicator. |
| Interaction | No buttons on the hero itself — booking is handled by the sticky bar below. |

**Content direction:** Evoke altitude (1375 m), silence, stone, mountain light. No promotional copy.

---

### 5.2 Sticky Booking Bar

**Purpose:** Continuous booking access throughout the entire scroll experience — mirroring the Zermatterhof pattern.

| Element | Requirement |
|---------|-------------|
| Position | Fixed or sticky below the hero; remains visible for the full page scroll. On mobile: collapses to a compact bar with expand gesture or fixed bottom strip. |
| Fields | Check-in date, check-out date, number of guests (adults / children). |
| CTA | Single primary button: "Check availability" / "Book" (RU: «Проверить наличие» / «Забронировать»). |
| Behaviour | Clicking CTA opens the booking engine (embedded widget, modal, or dedicated booking page). |
| Style | Light background, thin border or shadow; matches overall minimalist aesthetic; no bright accent colours. |

**Technical note:** Integration with the property's PMS / channel manager (e.g. Travelline, Bnovo, or custom engine) to be confirmed during discovery.

---

### 5.3 Accommodation

**Purpose:** Present rooms and suites as an experience of comfort within the landscape — not as a catalogue of amenities.

| Element | Requirement |
|---------|-------------|
| Layout | Full-width imagery alternating with text (editorial zigzag or full-bleed image + overlaid caption). |
| Content per unit type | Name, 2–3 sentences of narrative copy, key differentiator (view, size, character), link or inline gallery. |
| Room types | To be confirmed by client; typical structure: Standard, Superior, Suite / Family, or glamping units as applicable. |
| Amenities | Woven into prose or a single understated line — not an icon grid. |
| CTA | Soft inline link: "View rooms" → booking bar or room detail within booking engine. |

**Tone example:** *"Morning light enters through floor-to-ceiling glass. The ridge line sits at eye level. Silence is the primary amenity."*

---

### 5.4 Restaurant

**Purpose:** Convey the culinary identity and dining atmosphere of Vysota 1375.

| Element | Requirement |
|---------|-------------|
| Layout | Large food and interior photography; short editorial text. |
| Content | Philosophy of the kitchen (local Ossetian ingredients, seasonal menu, mountain context); dining setting description; operating hours. |
| Media | 2–4 hero images: plated dish, dining room, ingredients, view from terrace. |
| Menu | Optional link to downloadable PDF or seasonal menu page — not a full menu rendered on the homepage. |
| Reservation | Restaurant reservation via phone or a discreet form link — separate from room booking unless unified. |

---

### 5.5 Beyond Vysota 1375

**Purpose:** Inspire guests to explore the region's most iconic sites — the defining differentiator of this website versus the Zermatterhof reference. This section replaces a "hotel history" block.

**Section title (working):** *Beyond Vysota 1375* / *За пределами Высоты 1375*

**Introductory copy:** A short paragraph framing Ossetia as a destination — ancient, dramatic, largely undiscovered — and positioning Vysota 1375 as the base from which to explore it.

#### 5.5.1 Three Featured Destinations

Each destination is presented as a **sub-block** with equal visual weight:

| # | Destination | Key Fact | Narrative Focus |
|---|-------------|----------|-----------------|
| 1 | **Alan Holy Dormition Monastery** (Аланский Успенский монастырь) | Highest Orthodox monastery in Russia | Spiritual altitude, stone architecture against the sky, centuries of monastic life in the Caucasus |
| 2 | **Midagrabin Waterfalls** (Водопады Мидаграбин) | Highest waterfalls in Europe | Raw mountain water, glacial origins, the sound and scale of the Caucasus |
| 3 | **Dargavsky Necropolis — "City of the Dead"** (Даргавский некрополь) | Largest medieval necropolis in the North Caucasus; federal historical monument | Ossetian burial tradition, stone towers in the mist, proximity to the complex |

**Layout per destination:**

- Full-width or near-full-width photograph (landscape orientation).
- Destination name as section sub-heading.
- 3–5 sentences of evocative, factual copy.
- Distance / travel time from Vysota 1375 (e.g. "12 minutes on foot" for City of the Dead; "45 minutes by car" for Midagrabin).
- No bullet lists of "things to do" — narrative only.

**Closing line:** A single sentence connecting exploration back to the stay: *"These places are not excursions. They are the reason you came."*

---

### 5.6 About the Complex

**Purpose:** Ground the guest in what Vysota 1375 is — its setting, philosophy, and practical context.

| Element | Requirement |
|---------|-------------|
| Content | Location (Dargavs, 1375 m altitude), concept of the complex, architectural approach, relationship to the landscape, check-in / check-out times, accessibility notes. |
| Location block | Embedded map (subtle, not dominant) or stylised static map; driving directions from Vladikavkaz / Nalchik / nearest airport. |
| Tone | Factual but warm; answers "Where exactly is this?" and "What kind of place is it?" |

---

### 5.7 Reviews

**Purpose:** Social proof without disrupting the editorial flow.

| Element | Requirement |
|---------|-------------|
| Source | Curated guest quotes (client-approved) and/or aggregated rating from booking platforms. |
| Layout | 2–4 quotes displayed as large typographic pull-quotes; guest name and origin optional. |
| Style | No star-rating widgets or third-party review embeds that introduce foreign UI. |
| CTA | Optional link to full reviews on Ostrovok, Yandex, Google — as a discreet text link. |

---

### 5.8 Contact

**Purpose:** Provide all contact and arrival information.

| Element | Requirement |
|---------|-------------|
| Content | Phone, email, physical address, GPS coordinates, WhatsApp / Telegram (if used), social media links. |
| Arrival | Driving directions, parking, nearest settlements, recommended routes. |
| Form | Optional minimal contact form (name, email, message) — no multi-field enquiry forms. |
| Footer | Copyright, legal links, language toggle. |

---

## 6. Booking System Requirements

### 6.1 Sticky Bar (Primary Entry Point)

As described in §5.2 — present on every scroll position after the hero.

### 6.2 Booking Engine

| Requirement | Detail |
|-------------|--------|
| Integration | Connect to the property's reservation system (TBD: Travelline, Bnovo, direct PMS, or custom). |
| Flow | Date selection → room type → guest details → confirmation. |
| Display | Modal overlay or dedicated `/book` page that inherits site typography and colour palette. |
| Mobile | Fully responsive; date picker optimised for touch. |
| Language | Russian primary; English secondary. |
| Payment | Online prepayment or guarantee card — per business rules. |

### 6.3 Availability

Real-time or near-real-time sync with the PMS. No booking of unavailable dates.

---

## 7. Content and Copy Requirements

### 7.1 Languages

- **Russian** — primary language.
- **English** — full translation of all homepage sections.
- Language toggle in header; no separate URL structure required (client-side or path-based: `/en`).

### 7.2 Tone of Voice

| Attribute | Description |
|-----------|-------------|
| Evocative | Sensory, place-specific language |
| Restrained | Short sentences; no superlatives or marketing clichés |
| Informative | Distances, times, and practical facts where needed |
| Authentic | Rooted in Ossetian geography and culture |

### 7.3 Content Deliverables (Client Responsibility)

- [ ] Final copy for all homepage sections (RU + EN)
- [ ] Professional photography (interiors, exteriors, landscape, food, regional landmarks)
- [ ] Hero video (30–90 s ambient loop, 1080p minimum)
- [ ] Logo and brand assets
- [ ] Booking engine credentials and API access
- [ ] Approved guest review quotes
- [ ] Legal texts (privacy policy, terms)

---

## 8. Technical Requirements

### 8.1 Platform and Stack

To be finalised during technical discovery. Recommended approach:

| Layer | Recommendation |
|-------|----------------|
| Frontend | Static site generator or SPA (Next.js, Astro, or similar) for performance and SEO |
| CMS | Headless CMS (Sanity, Strapi, or Contentful) for non-technical content updates |
| Hosting | CDN-backed static hosting (Vercel, Netlify, or Russian-compliant hosting if required) |
| Analytics | Privacy-conscious analytics (Plausible, Yandex Metrica) |
| Maps | Yandex Maps or Mapbox embed for location section |

### 8.2 Performance

| Metric | Target |
|--------|--------|
| Largest Contentful Paint (LCP) | < 2.5 s on 4G |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Hero video | Lazy-loaded; poster image shown until interaction or viewport entry |
| Images | WebP / AVIF with responsive `srcset`; max 200 KB per optimised image |

### 8.3 SEO

- Semantic HTML structure with proper heading hierarchy.
- Meta titles and descriptions per language.
- Open Graph and Twitter Card tags for social sharing.
- `schema.org` markup: `Hotel`, `Restaurant`, `LocalBusiness`.
- `sitemap.xml` and `robots.txt`.
- Canonical URLs.

### 8.4 Accessibility

- WCAG 2.1 Level AA compliance.
- Keyboard-navigable booking bar and all interactive elements.
- Alt text on all meaningful images.
- Sufficient colour contrast (4.5:1 minimum for body text).

### 8.5 Security and Compliance

- HTTPS enforced.
- GDPR / Russian Federal Law No. 152-FZ (personal data) compliance for contact and booking forms.
- Cookie consent banner — minimal, non-intrusive, consistent with design principles.

### 8.6 Browser and Device Support

- Latest two versions of Chrome, Firefox, Safari, Edge.
- iOS Safari and Android Chrome.
- Responsive breakpoints: mobile (< 768 px), tablet (768–1024 px), desktop (> 1024 px).

---

## 9. Animation and Interaction Specification

| Interaction | Behaviour |
|-------------|-----------|
| Scroll reveal | Sections fade in and translate up 20–40 px; triggered at 15% viewport entry |
| Parallax | Subtle (5–10% offset) on hero and full-bleed images only |
| Header | Transparent on hero; transitions to solid light background on scroll |
| Anchor scroll | Smooth scroll with 80 px offset for sticky header + booking bar |
| Image hover | Optional 1.02× scale over 600 ms on gallery images |
| Booking bar | Slides into view as hero exits viewport; no jump or layout shift |

All animations disabled when `prefers-reduced-motion: reduce` is set.

---

## 10. Deliverables

| # | Deliverable | Description |
|---|-------------|-------------|
| 1 | **Design system** | Colour palette, typography scale, spacing, component library |
| 2 | **Wireframes** | Low-fidelity layout for all homepage sections (desktop + mobile) |
| 3 | **Visual design** | High-fidelity mockups (Figma) for desktop and mobile homepage |
| 4 | **Frontend build** | Responsive, production-ready homepage |
| 5 | **Booking integration** | Sticky bar connected to live booking engine |
| 6 | **CMS setup** | Editable content fields for all text and images |
| 7 | **SEO and analytics** | Configured and verified |
| 8 | **Documentation** | Content editing guide for non-technical staff |
| 9 | **Legal pages** | Privacy policy and terms of use |

---

## 11. Project Phases

| Phase | Activities | Duration (estimate) |
|-------|-----------|---------------------|
| **1. Discovery** | Stakeholder briefing, booking engine selection, content audit, competitor review | 1–2 weeks |
| **2. Design** | Wireframes, visual design, client review and approval | 2–3 weeks |
| **3. Content** | Photography, video, copywriting (parallel with design) | 2–4 weeks |
| **4. Development** | Frontend build, CMS, booking integration, QA | 3–4 weeks |
| **5. Launch** | Staging review, performance audit, DNS cutover, post-launch monitoring | 1 week |

**Total estimated duration:** 9–14 weeks, depending on content readiness.

---

## 12. Success Criteria

The website will be considered successfully delivered when:

1. A guest can scroll through the entire homepage and understand what Vysota 1375 is, where it is, what they can eat, where they can stay, what they can explore, and how to book — **without leaving the page**.
2. The booking bar is accessible from every scroll position after the hero.
3. The **Beyond Vysota 1375** section presents all three regional landmarks with inspiring, narrative copy and strong photography.
4. The visual experience matches the premium minimalist standard set by the Zermatterhof reference.
5. Lighthouse performance score ≥ 85 on mobile; accessibility score ≥ 90.
6. The site is fully functional in Russian and English on desktop and mobile.
7. Real-time booking availability is confirmed end-to-end.

---

## 13. Open Questions for Client

| # | Question |
|---|----------|
| 1 | Which booking engine / PMS will be used? |
| 2 | What room types and unit names should appear in the Accommodation section? |
| 3 | Is restaurant reservation handled separately from room booking? |
| 4 | Are professional photo and video assets available, or is a production shoot required? |
| 5 | Preferred domain name and hosting jurisdiction (Russia / international)? |
| 6 | Social media accounts to link in footer? |
| 7 | Are there additional regional attractions to feature beyond the three specified? |
| 8 | Target launch date? |

---

## 14. Appendix: Section Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      HERO SCREEN                        │
│          Full-screen video / image slider               │
│                  Logo + tagline                         │
└────────────────────────┬────────────────────────────────┘
                         │ scroll
┌────────────────────────▼────────────────────────────────┐
│              STICKY BOOKING BAR  ← always visible       │
│     [ Check-in ] [ Check-out ] [ Guests ] [ Book ]      │
└────────────────────────┬────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
  ┌─────────────┐ ┌─────────────┐ ┌──────────────────┐
  │ACCOMMODATION│ │ RESTAURANT  │ │BEYOND VYSOTA 1375│
  │  Editorial  │ │  Editorial  │ │  3 destinations  │
  │  room story │ │  food story │ │  narrative blocks│
  └──────┬──────┘ └──────┬──────┘ └────────┬─────────┘
         │               │                  │
         └───────────────┼──────────────────┘
                         ▼
              ┌─────────────────────┐
              │  ABOUT THE COMPLEX  │
              │  Location + concept │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │      REVIEWS        │
              │  Curated quotes     │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │      CONTACT        │
              │  Phone · Email · Map│
              └─────────────────────┘
```

---

*End of document.*
