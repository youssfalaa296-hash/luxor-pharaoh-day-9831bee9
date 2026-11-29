import fs from 'node:fs';

const path = 'data/place-registry.v1.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));
const errors = [];
const ids = new Set();
const allowedZones = new Set(['east_bank','west_bank','valley_of_kings','east_bank_karnak','north_excursion','south_excursion']);
const allowedCoverage = new Set(['core','extended']);
const allowedFactStatuses = new Set(['SOURCE_CONFIRMED']);
const allowedAccessStatuses = new Set(['NOT_VERIFIED','UNVERIFIED','OPEN_CONFIRMED','CLOSED_CONFIRMED','RESTRICTED_CONFIRMED','TEMPORARILY_CLOSED_CONFIRMED']);

function fail(where, message) { errors.push(`${where}: ${message}`); }
function validHttps(value) {
  try { const u = new URL(value); return u.protocol === 'https:'; } catch { return false; }
}
function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value && value <= cairoToday();
}
function cairoToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const part = (type) => parts.find((item) => item.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}
function checkNames(where, names) {
  for (const lang of ['ar','en']) {
    if (typeof names?.[lang] !== 'string' || !names[lang].trim()) fail(where, `missing ${lang} name`);
  }
}
if (data.schemaVersion !== 1) fail('registry', 'schemaVersion must equal 1');
if (!Array.isArray(data.places) || data.places.length === 0) fail('places', 'must be a non-empty array');
if (!Array.isArray(data.discoveryCandidates)) fail('discoveryCandidates', 'must be an array');

for (const [i, place] of (data.places || []).entries()) {
  const where = place?.id || `places[${i}]`;
  if (!place || typeof place !== 'object' || Array.isArray(place)) { fail(where, 'must be an object'); continue; }
  for (const field of ['id','category','zone','coverage','evidenceType','sourceName','sourceUrl','sourceCheckedAt','factStatus','accessStatus','notes']) {
    if (typeof place[field] !== 'string' || !place[field].trim()) fail(where, `missing required field ${field}`);
  }
  if (ids.has(place.id)) fail(where, 'duplicate id');
  ids.add(place.id);
  checkNames(where, place.name);
  if (!allowedZones.has(place.zone)) fail(where, `unsupported zone ${place.zone}`);
  if (!allowedCoverage.has(place.coverage)) fail(where, `unsupported coverage ${place.coverage}`);
  if (!allowedFactStatuses.has(place.factStatus)) fail(where, `unsupported factStatus ${place.factStatus}`);
  if (!allowedAccessStatuses.has(place.accessStatus)) fail(where, `unsupported accessStatus ${place.accessStatus}`);
  if (!validHttps(place.sourceUrl)) fail(where, 'sourceUrl must be a valid HTTPS URL');
  if (!validDate(place.sourceCheckedAt)) fail(where, 'sourceCheckedAt must be a valid non-future YYYY-MM-DD date');
  if ('price' in place || 'ticketPrice' in place) fail(where, 'prices are prohibited in this registry until separately verified');
  if ('hours' in place || 'openingHours' in place) fail(where, 'opening hours are prohibited until separately verified');
  if (place.accessStatus !== 'NOT_VERIFIED') fail(where, 'initial registry records must not claim current access verification');
}

for (const [i, item] of (data.discoveryCandidates || []).entries()) {
  const where = item?.id || `discoveryCandidates[${i}]`;
  if (!item || typeof item !== 'object' || Array.isArray(item)) { fail(where, 'must be an object'); continue; }
  for (const field of ['id','category','zone','coverage','sourceType','sourceName','verificationStatus','accessStatus']) {
    if (typeof item[field] !== 'string' || !item[field].trim()) fail(where, `missing required field ${field}`);
  }
  if (ids.has(item.id)) fail(where, 'duplicate id across registry');
  ids.add(item.id);
  checkNames(where, item.name);
  if (!allowedZones.has(item.zone)) fail(where, `unsupported zone ${item.zone}`);
  if (!allowedCoverage.has(item.coverage)) fail(where, `unsupported coverage ${item.coverage}`);
  if (item.verificationStatus !== 'DISCOVERY_ONLY') fail(where, 'discovery candidate must remain DISCOVERY_ONLY');
  if (item.accessStatus !== 'UNVERIFIED') fail(where, 'discovery candidate must remain UNVERIFIED');
  if (item.sourceUrl !== null) fail(where, 'discovery candidate sourceUrl must remain null until a traceable source is attached');
  if (!Array.isArray(item.requiredChecks) || item.requiredChecks.length === 0) fail(where, 'requiredChecks must be a non-empty array');
}
if (data.policy?.noInventedData !== true) fail('policy', 'noInventedData must be true');
if (errors.length) {
  console.error(JSON.stringify({ status:'FAIL', placeCount:data.places?.length ?? 0, discoveryCandidateCount:data.discoveryCandidates?.length ?? 0, errors }, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({ status:'PASS', placeCount:data.places.length, discoveryCandidateCount:data.discoveryCandidates.length, uniqueIds:ids.size, pricesIncluded:0, unverifiedAccessClaims:0 }, null, 2));
