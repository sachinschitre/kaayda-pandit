# Mobile Application Strategy — कायदा पंडित

## Decision: React Native (Expo), not Flutter

| Option | Fit for this repo | Decision |
|--------|-------------------|----------|
| **React Native + Expo** (current) | Already in monorepo; shares TS types, API contracts, i18n patterns with Next.js web | **Adopt / deepen** |
| Flutter | Greenfield rewrite; no Dart code today; duplicates web effort | **Reject** |

**Why Expo stays:** one TypeScript talent pool, shared `@kaayda-pandit/types`, same REST API, faster parity with web chat/auth, EAS for Play Store / App Store.

---

## Current mobile baseline

| Layer | Status |
|-------|--------|
| Expo ~49 / RN 0.72 | Present |
| Theme + HI/EN i18n | Present |
| Auth context (SecureStore) | Stub only |
| Home marketing screen | Present |
| Chat / voice / legal browse | Absent |
| EAS / store configs | Absent |
| NativeWind / styling consistency | Partial (`className` used; NativeWind not fully confirmed in deps) |

---

## Build strategy (phased)

### Phase M0 — Foundation harden (prerequisite)
- Align Expo SDK (consider upgrade path 49 → current LTS when shipping)
- Add NativeWind (or StyleSheet design tokens) consistently
- API client module (`src/api/`) with JWT interceptors
- Env config via `expo-constants` / EAS secrets
- Fix `app.json` plugins vs deps (e.g. `expo-router` listed but app uses React Navigation)

### Phase M1 — Auth parity with web
- Screens: Login, Register, Phone OTP, Forgot password, Profile setup
- Wire `AuthProvider` to `/api/auth/*`
- Secure token storage + refresh
- Deep link / OAuth redirect scheme (`kaayda-pandit://`)

### Phase M2 — Core product: Chat
- Tab navigator: Home | Chat | Resources | Profile
- Conversation list + thread UI
- Text chat → `POST /api/chat/message`
- Conversation history → existing chat routes
- Offline-friendly message queue (optimistic UI)
- Always-visible legal disclaimer component

### Phase M3 — Voice assistant
- Record → `POST /api/chat/voice`
- Playback TTS audio from API
- Hindi + English locale for STT/TTS
- Permissions UX (mic) for iOS/Android

### Phase M4 — Legal content & queries
- Categories, FAQ, document templates browsers
- Submit structured legal query
- Query history / status

### Phase M5 — Ship
- EAS Build (preview + production profiles)
- App Store + Play Store listings (HI/EN)
- Crash/analytics (e.g. Sentry + privacy-safe events)
- Push notifications for query answers (optional)
- Soft launch → India metros → national

---

## Technical architecture (target)

```
apps/mobile
├── App.tsx / navigation (tabs + auth stack)
├── src/
│   ├── api/           # fetch wrappers → apps/api
│   ├── screens/       # Auth, Chat, Legal, Profile
│   ├── components/    # ChatBubble, Disclaimer, VoiceButton
│   ├── providers/     # Auth, Theme, I18n (existing)
│   ├── hooks/         # useChat, useVoice, useAuthApi
│   └── storage/       # SecureStore helpers
└── eas.json           # build profiles
```

**Backend remains** `apps/api` + Prisma. Mobile is a client; no Flutter or separate BFF required for MVP.

## Shared code policy

| Share across web + mobile | Keep platform-specific |
|---------------------------|------------------------|
| `@kaayda-pandit/types` | UI components (RN vs DOM) |
| API request/response shapes | Navigation |
| i18n string keys (sync `locales` ↔ `messages`) | Voice capture APIs |
| Validation schemas (if extracted) | Store / deep-link config |

## Success criteria for “mobile app in place”

- [ ] User can register/login on device  
- [ ] User can complete a bilingual legal chat session  
- [ ] Voice ask → text/audio answer works on device  
- [ ] Internal TestFlight / Play internal testing build  
- [ ] Crash-free sessions ≥ 99% in soft launch cohort  

Detailed feature phasing with business metrics is in [PRODUCT_ROLLOUT_CANVAS.md](./PRODUCT_ROLLOUT_CANVAS.md).
