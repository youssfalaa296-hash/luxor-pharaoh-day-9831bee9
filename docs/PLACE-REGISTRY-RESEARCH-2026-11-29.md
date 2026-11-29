# LUXOR PHARAOH DAY — Place Registry Research v1

**Research date:** 2026-11-29  
**Branch:** `research/verified-luxor-place-registry-2026-11-29`  
**Scope:** Read-only inspection of the existing repository followed by isolated, reviewable branch changes. No `main` update, merge, deployment, Vercel setting change, database mutation, or secret access was performed.

## Product decisions incorporated

- Visitor experience: free exploration plus editable smart itineraries.
- Coverage: Greater Luxor. Central Luxor / East Bank / West Bank are the core area; Dendera and Esna are extended excursions and must not be presented as central-city stops.
- Languages: Arabic and English.
- Product rule: KNOW → CHECK → GO.
- Trust rule: source-confirmed identity/history does not imply current access, opening, ticket price, amenities, or transport operation.

## Repository inspection

- Repository: `youssfalaa296-hash/luxor-pharaoh-day-9831bee9`
- Default branch: `main`
- Inspected main head: `a8e3488e08b36395d695a755dc3757b6aa90dfd4`
- Package: Next.js 16.4.2 / React 19.2.0 / npm 11.19.0.
- This repository is a Next.js web app. Root `app.json` and `eas.json` were not found; do not treat this as an Expo / React Native Android project.
- Existing `data/official-sites.json` contains only four places.
- Existing `lib/smart-day.ts` selects from that four-record list and does not compute geographic distance or live availability.
- Existing daily freshness policy is 14 days. All four current records were last reviewed 2026-10-23.
- GitHub Actions Data Freshness run #58 (2026-11-29) failed at the freshness step. Its log lists all four records as stale. The runtime setup and npm ci steps passed.
- The latest visible Node CI and Browser QA successes in the inspected Actions list are from 2026-10-23; they do not prove the current source or current production deployment.
- The GitHub branch endpoint reported `main` as not protected. This needs owner-side review; no protection settings were changed.

## Registry v1

File: `data/place-registry.v1.json`

The first source-backed inventory contains 15 archaeological, museum, and cultural records:
1. Luxor Temple
2. Karnak Temple Complex
3. Avenue of Sphinxes
4. Luxor Museum
5. Mummification Museum
6. Valley of the Kings
7. Valley of the Queens
8. Deir al-Bahari / Hatshepsut Temple
9. Medinet Habu
10. Ramesseum
11. Colossi of Memnon / Amenhotep III mortuary-temple area
12. Deir el-Medina
13. Dendera Temple (extended excursion)
14. Esna Temple (extended excursion)
15. Rabuya and Samut tombs at Khokha

Five rest / transport discovery candidates are separately recorded and deliberately remain unverified:
- Luxor Nile Corniche
- Luxor Temple Square
- East Bank public ferry landing
- West Bank public ferry landing
- Host House Garden (commercial rest stop, not a free public park)

No current ticket prices or operating hours are included in this new registry. The existing legacy price dataset is not silently overwritten.

## Evidence sources

Primary government sources:
- Ministry, Ancient Thebes and its Necropolis: https://egymonuments.gov.eg/en/world-heritage/ancient-thebes-and-its-necropolis
- Ministry, Karnak: https://egymonuments.gov.eg/archaeological-sites/karnak
- Ministry, Luxor Temple: https://egymonuments.gov.eg/en/monuments/luxor-temple
- Ministry, Valley of the Kings: https://egymonuments.gov.eg/en/archaeological-sites/valley-of-the-kings
- Ministry, Medinet Habu: https://egymonuments.gov.eg/monuments/the-temple-of-medinet-habu/
- Ministry, Ramesseum: https://egymonuments.gov.eg/monuments/the-ramesseum-the-temple-of-ramses-ii/
- Ministry, Dendera: https://egymonuments.gov.eg/monuments/temple-of-dendera
- Ministry, Mummification Museum: https://egymonuments.gov.eg/en/museums/mummification-museum/
- Ministry, Esna restoration announcement: https://egymonuments.gov.eg/en/news/restoration-works-on-the-ceiling-of-esna-temple
- State Information Service, Luxor Museum: https://sis.gov.eg/en/egypt/tourism/cultural-tourism/museums/luxor-museum-1/
- Ministry, Nefertari tomb discovery / closure notice (2024): https://egymonuments.gov.eg/events/the-anniversary-of-the-discovery-of-queen-nefertari-s-tomb/
- Ministry, Colossi / Amenhotep III restoration discoveries: https://egymonuments.gov.eg/en/news/new-archaeological-discoveries-in-the-project-to-restore-the-colossi-of-memnon-and-the-temple-of-king-amenhotep-iii
- Reuters, restored Rabuya and Samut tombs inaugurated 2026-05-14: https://www.reuters.com/world/africa/egypt-unveils-two-restored-new-kingdom-tombs-luxor-2026-05-14/

UNESCO cross-check:
- Ancient Thebes with its Necropolis: https://whc.unesco.org/en/list/87

## Quality rules added

- Unique IDs across the full registry.
- Required Arabic and English names.
- Required zone, coverage, evidence type, source identity, source URL, and source-check date.
- HTTPS source URLs and valid non-future ISO dates.
- Explicit distinction between source-confirmed facts and current visitor access.
- No ticket prices or opening hours in v1 until separately verified.
- Discovery candidates must remain `DISCOVERY_ONLY` / `UNVERIFIED`, have a non-empty field-check list, and cannot claim an unsupported source URL.
- New command: `npm run verify:places`.
- The existing `npm run verify` pipeline now includes place-registry validation.

## Important limitations / next evidence needed

1. The 15 source-backed records are an initial inventory, not an exhaustive census of every tomb, chapel, museum room, public square, garden, toilet, shade point, clinic, pharmacy, or rest stop in Greater Luxor.
2. The Valley of the Kings and Valley of the Queens must be expanded into individual tomb records. Never infer which tombs are open from a general site page.
3. Tombs in the Theban Necropolis (including Nobles' Tombs, Asasif, Khokha, Dra Abu el-Naga, Qurnet Murai, and Deir el-Medina) require individual identifiers, source pages, and a separate daily access status.
4. Esna and Dendera are outside central Luxor and require travel-time / transport evidence before itinerary recommendations.
5. Public rest facilities require field verification or traceable official/local-provider evidence: exact position, public vs commercial status, free entry/consumption rules, opening, seating, shade, toilets, accessibility, lighting, and safety.
6. Current prices and hours must be checked from the official ticket / Ministry source at the time they are displayed. Do not refresh `lastReviewed` merely to clear CI.
7. The current app's four-item `official-sites.json` remains unchanged in this branch; integrating the new registry into visitor-facing pages requires a separate review because the old schema mixes prices/hours with the site identity model.

## Acceptance

The registry validation script is committed on this branch. CI execution and a passing result are **pending** until the branch is opened as a pull request and the corresponding GitHub Actions run completes. No test is claimed as passed in this report.
