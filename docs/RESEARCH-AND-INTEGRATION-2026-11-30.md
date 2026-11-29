# LUXOR PHARAOH DAY — Research, Data and Product Integration v2

**Review date:** 2026-11-30  
**Branch:** `research/verified-luxor-place-registry-2026-11-29`  
**Pull request:** #29 (draft; do not merge or deploy yet)  
**Base branch:** `main` remains unchanged by this work.

## Product decisions
- Visitor experience: both free exploration and editable smart suggestions.
- Coverage: Greater Luxor; central Luxor and the two banks are core, Dendera / Esna / Tod / al-Moalla are extended excursions.
- Languages: Arabic and English.
- Trust states are separated: source-confirmed place identity/history is not proof of current access, current opening, service availability, ticket price, or route feasibility.

## Repository audit
- Repository: `youssfalaa296-hash/luxor-pharaoh-day-9831bee9`.
- The project is a Next.js web application (not an Expo / React Native Android application).
- The existing legacy `data/official-sites.json` contains four featured places and is still the source for the price-check screen.
- Existing smart-day logic originally selected from only those four entries and did not calculate route geometry, current crowding, or live availability.
- The original 14-day freshness check failed because all four legacy entries were last reviewed on 2026-10-23.
- `main` branch protection was reported disabled during the audit. No branch protection or production settings were changed.

## Archaeological registry
File: `data/place-registry.v1.json`

The inventory now contains **39 bilingual archaeological / museum / cultural records**, including:
- East Bank: Luxor Temple, Karnak complex, Avenue of Sphinxes, Luxor Museum, Mummification Museum, Mut and Khonsu precinct temples.
- West Bank: Valley of the Kings and Queens, Deir al-Bahari / Hatshepsut, Medinet Habu, Ramesseum, Colossi of Memnon, Deir el-Medina, named tombs KV9, KV17, KV62, TT52, TT416, TT417, TT159, TT286, and the Khokha tomb records.
- Extended excursions: Dendera, Esna, Temple of Tod, and Tombs of al-Moalla.

The inventory is deliberately not described as exhaustive. Further individual tombs, chapels, museums, public facilities and accessible amenities require separate source records and verification.

### Source records added in v2
- KV9 (Ramesses VI): https://egymonuments.gov.eg/monuments/tomb-of-ramesses-vi-kv9/
- KV17 (Sety I): https://egymonuments.gov.eg/en/monuments/tomb-of-sety-i-kv17/
- KV62 (Tutankhamun): https://egymonuments.gov.eg/en/news/gilded-coffin-of-king-tutankhamun/
- TT52, TT416, TT417: https://sis.gov.eg/en/media-center/news/luxor-restores-three-ancient-tombs-to-boost-tourism/
- TT159, TT286: https://egymonuments.gov.eg/en/news/the-completion-of-conservation-and-training-activities-in-dra-abu-el-naga-in-collaboration-with-the-arce/
- Mut / Khonsu precinct temples: https://egymonuments.gov.eg/archaeological-sites/karnak
- Temple of Tod, Tombs of al-Moalla, TT100, TT96, TT56, TT31, TT279, al-Asasif, al-Khokha, Roy and Shuroy, Qurnet Murai, Temple of Seti I, Temple of Isis and Temple of Merenptah: Ministry ticket schedule PDF (published November 2024): https://www.mota.gov.eg/media/5a2ja2iu/ticket-english-5-11-2024-1.pdf

Every registry record retains `accessStatus: NOT_VERIFIED`. In particular, the 12 April 2026 government report described TT416 and TT417 as being prepared for public opening, not as confirmed open now.

## Visitor support and service discovery
File: `data/visitor-support.v1.json`

- Five national emergency / visitor hotlines are source-backed: Police 122, Ambulance 123, Fire 180, Tourist Police 126, Tourism Information 19654.
- Nine local service leads are recorded: two public ferry piers, Karnak Visitor Center, two hospitals, and four pharmacy listings.
- Every local lead remains `DISCOVERY_ONLY` and `NOT_VERIFIED`. No opening hours or emergency capability are asserted.
- The public ferry guide is retained only as a historical reference; its old hours and no current fare are not shown as live data.

Official hotline source: https://www.experienceegypt.eg/en/usefulinfo  
Additional Police 122 source: https://www.experienceegypt.eg/files/Egypt%20Tourism%20Guide-Eng.pdf

## Legacy price and opening-hours refresh
Seven ticket records were rechecked against Ministry pages / the official ticket portal on 2026-11-30 and their displayed values were updated:
- Luxor Temple: 07:00–20:00; foreign adult/student EGP 500/250; Egyptian adult/student EGP 40/20.
- Karnak: 06:00–17:00; foreign adult/student EGP 600/300; Egyptian adult/student EGP 40/20.
- Valley of the Kings: 06:00–17:00; foreign adult/student EGP 750/375; Egyptian adult/student EGP 60/30.
- Deir al-Bahari: 06:00–17:00; foreign adult/student EGP 360/180; Egyptian adult/student EGP 40/20.\n- Temple of Mut at Karnak: 06:00–17:00; foreign adult/student EGP 200/100; Egyptian adult/student EGP 10/5 (separate ticket from the main Karnak ticket).\n- Luxor Museum: EGP 400/200 foreign and EGP 30/10 Egyptian; seasonal morning/evening sessions as listed on the official ticket portal.\n- Mummification Museum: EGP 220/110 foreign and EGP 20/5 Egyptian; seasonal morning/evening sessions as listed on the official ticket portal.

These are the values displayed on the Ministry's pages when checked, not a guarantee that the ticket office will never change them. The visitor should still check the official source before payment.
Sources:
- https://egymonuments.gov.eg/en/monuments/luxor-temple
- https://egymonuments.gov.eg/archaeological-sites/karnak
- https://egymonuments.gov.eg/archaeological-sites/valley-of-the-kings
- https://egymonuments.gov.eg/en/archaeological-sites/deir-al-bahari/\n- https://egymonuments.gov.eg/archaeological-sites/karnak (Mut Temple separate ticket)\n- https://egymonuments.com/en/locations/details/LuxorMuseum\n- https://egymonuments.com/en/locations/details/MummificationMuseumLuxor

## Application integration
- Added `lib/registry.ts` to expose typed bilingual place, service and emergency datasets.
- Explore now renders the full 27-place source-backed registry split into core and extended excursions.
- Smart Day now selects from the expanded registry by actual categories (temples, royal tombs, private tombs, museums, extended excursions).
- Smart Day explicitly labels results as suggestions, not a calculated route; no distance, travel time, live crowd level, or access claim is fabricated.
- Emergency page reads the national hotline data and links each source.
- Transport page distinguishes ferry location discovery from current operating facts.
- Added `/services` for emergency hotlines and local hospital/pharmacy/ferry/visitor-center leads.
- Search now includes individual tomb identifiers and visitor services.
- Visitor Center links to the new services directory.


## Public rest spaces and visitor facilities
File: `data/rest-stops.v1.json`

Five public-space / facility records are now separated from commercial services:
- East Bank Nile Corniche — government report dated 3 January 2026 documents paving, lighting and greenery upgrades.
- West Bank Nile Corniche — the same government report describes a glass walkway, pergolas, benches, green spaces, docks and other development features.
- Luxor Temple Square — third-party place listing; public-entry conditions remain unverified.
- Commonwealth Public Garden — third-party discovery listing; exact access and free-entry policy remain unverified.
- Karnak Temple visitor toilet — the Ministry's Karnak page explicitly lists a toilet service; its exact location, fee, accessibility and live operation are not stated.

All current access and rest-suitability states remain unverified. The new `/services` page separates these public spaces from hospitals, pharmacies, ferry nodes and other local service leads.

Official government source for the Corniche works: https://sis.gov.eg/en/media-center/news/pm-inspects-nile-corniche-development-in-luxor/  
Official Karnak service source: https://egymonuments.gov.eg/archaeological-sites/karnak

The date validation scripts now use the `Africa/Cairo` calendar date so that a local review performed just after midnight in Egypt is not incorrectly rejected as a future date by a UTC-based GitHub runner.

## Automated quality gates
- `npm run verify:places`: schema / bilingual names / unique IDs / HTTPS source / source dates / no unsupported access, hours or price claims.
- `npm run verify:support`: emergency hotline source and format checks; local listing status checks; transport historical-reference checks.
- `npm run verify`: includes both validators.
- Dedicated GitHub Actions workflow runs the registry and support validators.
- Browser QA and Node CI are configured on the draft PR.

## Security finding and remediation
The first Node CI run passed registry validation and production audit, but failed preflight because the four legacy data records were stale. It also showed Next.js 16.4.2 affected by November 2026 moderate advisories. The research branch now pins `next` and `eslint-config-next` to 16.4.6 and adds a branch-scoped lockfile refresh workflow. The resulting lockfile refresh, npm audits, lint, typecheck and production build must finish before declaring the branch accepted.
No dependency change is being made on `main`.

## Remaining release blockers
1. Confirm all current workflow results on the final branch head.
2. Confirm the new package-lock was regenerated by CI and both production and critical audits pass.
3. Verify exact coordinates and route graph with traceable geographic data before displaying travel distance/time.
4. Expand individual tomb records beyond the current sample and confirm today's access with Ministry / ticket portal.
5. Field-check rest areas, public toilets, shade, seating, step-free access, lighting, safety, and public-vs-commercial entry rules.
6. Call each listed hospital/pharmacy and ferry operator to confirm branch, phone, current opening, service, and entrance. Do not claim emergency capability based on category alone.
7. Confirm mobile browser / Android install behavior, offline caching, accessibility, and real visitor task completion on physical devices.
8. Confirm production domain / Vercel project ownership and deployment health. No deployment or production activation is included in this research PR.

## Acceptance statement
This branch contains a substantially expanded source-backed dataset and app integration. It is **not yet a production release**. No claim is made that every tomb, amenity, service, route, price, or operational detail in Greater Luxor has been exhaustively verified. Do not merge or deploy until the remaining gates have evidence.
