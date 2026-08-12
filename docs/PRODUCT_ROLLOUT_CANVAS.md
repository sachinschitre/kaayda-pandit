# Product Rollout Canvas — कायदा पंडित (Kaayda Pandit)

Legal AI assistant for India (Hindi + English): web + **React Native (Expo)** mobile, shared Node API.

> No prior roadmap existed in the repo or GitHub issues. This canvas is the canonical GTM / GDM plan and phased delivery roadmap.

---

## 1. Lean Product Canvas

| Block | Definition |
|-------|------------|
| **Problem** | Indians struggle to get affordable, timely, bilingual first-line legal *information* (family, property, labor, consumer). Lawyers are expensive; portals are dense and English-heavy. |
| **Customer segments** | (1) Urban/semi-urban consumers 22–45 (2) Tier-2/3 Hindi-first users (3) Early freelancers/MSMEs needing contracts & compliance pointers (4) Later: law students / junior advocates as power users |
| **UVP** | “कायदा पंडित — ask in Hindi or English, get clear legal *information* with sources and disclaimers, on phone or web.” |
| **Solution** | Conversational AI + voice + curated FAQs/templates; always “not a substitute for a lawyer”; optional lawyer-referral marketplace later |
| **Channels** | Play Store / App Store, SEO (web), WhatsApp/Telegram share, YouTube explainers, campus & NGO partnerships, Meta/Google ads |
| **Revenue** | Freemium → subscription + pay-per-deep-query + B2B seats + lead fees to verified lawyers |
| **Cost structure** | LLM/STT/TTS infra, engineering, legal content review, CAC (ads + partnerships), compliance, cloud |
| **Key metrics** | WAU, queries/user, HI share %, free→paid conversion, CAC, LTV, LTV:CAC, payback, churn, NPS, hallucination incident rate |
| **Unfair advantage** | Hindi-first UX + India-specific corpus + monorepo shipping web+mobile together + trust (disclaimers, citations, human review loop) |

---

## 2. GDM (Go-to-Market / Growth & Distribution Model) Parameters

### 2.1 Positioning & wedge

- **Wedge use-cases (Phase 1):** divorce/process overview, property registration basics, consumer complaint steps, labor wage/PF FAQs  
- **Promise:** speed + language access, **not** courtroom representation  
- **Trust rails:** disclaimer on every answer, citation links, “talk to a lawyer” CTA from Phase 2

### 2.2 Distribution model

| Stage | Primary engines | Secondary |
|-------|-----------------|-----------|
| Soft launch | Organic + founder network + legal-aid NGOs | Product Hunt / IndieHackers (EN) |
| Growth | ASO (Play Store HI/EN), Google Ads (intent keywords), Meta (Hindi video), WhatsApp virality (share answer cards) | Campus ambassadors, regional influencers |
| Scale | SEO content hub, partnerships (HR platforms, housing portals), B2B employer legal helpdesk | Lawyer marketplace referrals |

### 2.3 Unit economics targets (India consumer SaaS — planning assumptions)

Assumptions are **planning defaults** for modeling; recalibrate after first 1,000 paid users.

| Parameter | Symbol | Soft launch target | Scale target (M18) | Notes |
|-----------|--------|--------------------|--------------------|-------|
| **Customer Acquisition Cost** | **CAC** | ₹180–350 | ₹120–220 | Blended (organic + paid). Paid search alone may be ₹400–800 until ASO matures |
| Average Revenue Per User (monthly) | ARPU | ₹99–149 | ₹149–249 | Freemium; paid = Pro monthly |
| Gross margin (after LLM/voice COGS) | GM% | 55–65% | 70%+ | Improve via caching, smaller models for FAQ, RAG |
| Contribution margin / user / mo | CM | ~₹60–100 | ~₹110–180 | ARPU × GM% |
| Monthly logo churn (paid) | Churn | ≤8% | ≤4–5% | Legal tools stick if history + templates retained |
| Gross logo retention | — | ≥92% | ≥95% | |
| Expected lifetime (months) | 1/churn | ~12.5 | ~20–25 | |
| **LTV** | ARPU × GM% × lifetime | **₹750–1,250** | **₹2,200–4,500** | |
| **LTV : CAC** | — | **≥3 : 1** | **≥4 : 1** | Do not scale paid if &lt; 2.5 |
| **CAC payback** | CAC / CM | **≤ 4 months** | **≤ 3 months** | |
| Free → trial/paid conversion | CVR | 2–4% | 5–8% | Gate: query limits + voice minutes |
| Organic share of new users | — | 40% | 60%+ | Via ASO + SEO + referrals |
| Referral rate | invites / user / mo | 0.1 | 0.3 | In-app “share answer” |
| Viral coefficient | k | &lt;0.2 | 0.3–0.5 | Unlikely pure viral; treat as assist |
| Activation (Time-to-value) | TTV | &lt; 3 min | &lt; 2 min | First useful answer in session 1 |
| WAU / MAU | stickiness | ≥0.35 | ≥0.45 | |
| Support tickets / 100 WAU | — | &lt;5 | &lt;3 | In-app FAQ deflection |

### 2.4 Pricing sketch (INR)

| Tier | Price | Limits (illustrative) |
|------|-------|------------------------|
| Free | ₹0 | 5 text queries/day, 1 voice/day, FAQ browse |
| Pro | ₹149/mo or ₹1,299/yr | Unlimited text (fair use), 60 voice min/mo, history sync, templates |
| Pro+ Family | ₹249/mo | 3 profiles |
| Business | ₹999+/seat/mo | Admin, audit logs, custom categories |
| Lawyer leads (later) | CPA ₹300–1,500 | Intent-qualified referral |

### 2.5 CAC by channel (planning bands)

| Channel | Est. CAC | Quality | When to use |
|---------|----------|---------|-------------|
| ASO / organic store | ₹40–100 | High | Always invest |
| SEO / content | ₹60–150 (blended) | High | From Phase 2 |
| Referral / WhatsApp | ₹30–80 | Highest | From Phase 1 share cards |
| Google Search Ads | ₹350–900 | High intent | Scale only if LTV:CAC OK |
| Meta Ads (Hindi video) | ₹200–500 | Medium | Creative testing Phase 2 |
| Influencer / campus | ₹150–400 | Variable | Regional HI markets |
| Partnerships (housing/HR) | ₹100–250 | High | Phase 3 B2B2C |

### 2.6 North-star & guardrails

- **North-star:** Weekly Active Queriers (WAQ) who receive ≥1 *cited* answer  
- **Guardrails:** hallucination severity rate, legal complaint rate, refund rate, store rating ≥4.2, PII incident count = 0  

---

## 3. Feature Delivery Roadmap

Legend: **W** = Web, **M** = Mobile (Expo), **A** = API/Data, **G** = Growth/GTM

### Phase 0 — Stabilize foundation
**Goal:** Reliable monorepo; kill pure mocks for auth persistence.

| ID | Feature | Surfaces | Exit criteria |
|----|---------|----------|---------------|
| P0.1 | Prisma wired for User, Session, OTP | A | Register/login persists in Postgres |
| P0.2 | JWT + refresh hardened; env docs | A, W | Auth flows work against real DB |
| P0.3 | Mobile API client + env | M | App hits `/health` and auth endpoints |
| P0.4 | Shared i18n key sync process | W, M | HI/EN parity checklist |
| P0.5 | Legal disclaimer component standard | W, M | Shown on every answer |

### Phase 1 — Consumer MVP (soft launch)
**Goal:** First 500–2,000 users can get bilingual answers on **web + mobile**.

| ID | Feature | Surfaces | Exit criteria |
|----|---------|----------|---------------|
| P1.1 | Real LLM integration (RAG-ready prompts) | A | Replace keyword mocks for chat |
| P1.2 | Chat UI parity on mobile | M | Send/receive, history, disclaimer |
| P1.3 | Auth screens on mobile | M | Email + phone OTP login |
| P1.4 | Conversation persistence | A, W, M | Reload history across devices |
| P1.5 | Categories + FAQ from DB | A, W, M | Seed Family/Property/Labor/Consumer |
| P1.6 | Rate limits + Free tier caps | A | Abuse-resistant soft launch |
| P1.7 | Play internal testing + TestFlight | M, G | Closed beta builds live |
| P1.8 | Basic analytics + crash reporting | W, M | Funnel: install→query→return |

**Phase 1 GDM targets:** CAC ≤ ₹350 blended · Activation ≥ 40% · Store rating n/a until public · LTV:CAC measured qualitatively

### Phase 2 — Voice + trust + monetization pilot
**Goal:** Differentiate with Hindi voice; introduce paid tier.

| ID | Feature | Surfaces | Exit criteria |
|----|---------|----------|---------------|
| P2.1 | Production STT (HI/EN) | A, M, W | Voice query accuracy usable in HI |
| P2.2 | Production TTS playback | A, M, W | Answer read-aloud |
| P2.3 | Citations / source snippets | A, W, M | ≥70% answers with source refs |
| P2.4 | Human escalation / “review this” | A, W | Flagged answers queue |
| P2.5 | Pro subscription (UPI / Razorpay) | A, W, M | First 100 paying users |
| P2.6 | Shareable answer cards (WhatsApp) | M, W, G | Referral tracking links |
| P2.7 | ASO localization + screenshots | G | Public Play Store listing |
| P2.8 | Content SEO landing pages | W, G | Top 20 intent queries indexed |

**Phase 2 GDM targets:** ARPU ≥ ₹120 · CVR ≥ 3% · CAC payback ≤ 4 mo · LTV:CAC ≥ 3

### Phase 3 — Depth & distribution
**Goal:** Templates, personalization, broader acquisition.

| ID | Feature | Surfaces | Exit criteria |
|----|---------|----------|---------------|
| P3.1 | Document templates / checklists | A, W, M | Download/fill core templates |
| P3.2 | State-aware guidance (India states) | A | Jurisdiction disambiguation |
| P3.3 | Push notifications (query ready) | M | Opt-in pushes working |
| P3.4 | Offline FAQ pack | M | Core FAQs without network |
| P3.5 | Campus / NGO partner packs | G | 5 active partners |
| P3.6 | Paid acquisition scale playbook | G | Channels meeting LTV:CAC ≥ 3 |

### Phase 4 — Marketplace & B2B
**Goal:** Expand revenue beyond subscriptions.

| ID | Feature | Surfaces | Exit criteria |
|----|---------|----------|---------------|
| P4.1 | Verified lawyer directory + lead routing | A, W, M | CPA pilots in 2 cities |
| P4.2 | Business seats / admin | A, W | 3 B2B design partners |
| P4.3 | Audit logs & export | A, W | Compliance-ready exports |
| P4.4 | Additional languages (e.g. Hinglish polish, Marathi/Tamil experiment) | W, M | One new locale beta |

### Phase 5 — Scale & moat
**Goal:** Corpus quality + efficiency.

| ID | Feature | Surfaces | Exit criteria |
|----|---------|----------|---------------|
| P5.1 | Continuous RAG corpus pipeline | A | Automated ingest + review |
| P5.2 | Model routing (cheap vs strong) | A | COGS ↓ 30% vs Phase 2 |
| P5.3 | Quality eval harness (legal golden set) | A | Regression gates in CI |
| P5.4 | National brand campaign | G | Brand search lift; organic ≥ 60% |

---

## 4. Rollout timeline (delivery sequencing)

Calendar dates intentionally omitted; sequence by dependency.

```mermaid
flowchart LR
  P0[Phase 0 Foundation] --> P1[Phase 1 MVP Soft Launch]
  P1 --> P2[Phase 2 Voice + Paid]
  P2 --> P3[Phase 3 Depth + Dist]
  P3 --> P4[Phase 4 Marketplace + B2B]
  P4 --> P5[Phase 5 Scale + Moat]
```

| Phase | Product focus | Mobile focus | GTM focus |
|-------|---------------|--------------|-----------|
| 0 | Real DB auth | API client | Internal only |
| 1 | Chat MVP bilingual | Auth + Chat | Closed beta |
| 2 | Voice + citations + paywall | Store public | Paid + referral |
| 3 | Templates + states | Push + offline FAQ | Partners + SEO |
| 4 | Lawyer leads + B2B | Lead flows | City expansion |
| 5 | Eval + cost moat | Polish | Brand |

---

## 5. Risk register (product + GDM)

| Risk | Impact | Mitigation |
|------|--------|------------|
| Hallucinated legal advice | Trust / legal | Disclaimers, citations, human review, refuse high-risk topics |
| High LLM CAC-equivalent COGS | Margins | Cache FAQ, RAG, model routing, rate limits |
| CAC inflation on Google Ads | Unit economics | Cap bids; shift to ASO/SEO/referral when LTV:CAC &lt; 3 |
| Store policy / sensitive categories | Distribution | Clear medical/legal disclaimers; age ratings; content policies |
| Flutter rewrite temptation | Delay | Stay on Expo; document decision in MOBILE_STRATEGY |
| Mock AI left in prod | Reputation | Phase 0–1 exit gates require real model + eval samples |

---

## 6. Operating cadence

- **Weekly:** WAQ, activation, crash-free, COGS/query, funnel  
- **Biweekly:** CAC by channel, CVR, churn early signal  
- **Monthly:** LTV:CAC, payback, roadmap re-rank, legal quality review  
- **Per phase exit:** Meet table exit criteria before unlocking next phase spend  

---

## 7. Immediate next actions

1. Execute **Phase 0** (Prisma auth + mobile API client)  
2. Implement **Phase 1 mobile chat + auth** per [MOBILE_STRATEGY.md](./MOBILE_STRATEGY.md)  
3. Replace chat mocks with LLM + disclaimer/citation contract  
4. Stand up analytics events: `install`, `signup`, `first_query`, `share`, `subscribe`  
5. Create GitHub milestones matching Phase 0–2 for tracking  

---

## Related docs

- [CURRENT_STATE.md](./CURRENT_STATE.md) — repo assessment  
- [MOBILE_STRATEGY.md](./MOBILE_STRATEGY.md) — Expo build plan  
