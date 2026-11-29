import fs from 'node:fs';

const path = 'data/visitor-support.v1.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));
const errors = [];
const ids = new Set();
const fail = (where, message) => errors.push(`${where}: ${message}`);
const validDate = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value && value <= cairoToday();
};
function cairoToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const part = (type) => parts.find((item) => item.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}
const validHttps = (value) => {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
};
const checkNames = (where, names) => {
  for (const lang of ['ar','en']) {
    if (typeof names?.[lang] !== 'string' || !names[lang].trim()) fail(where, `missing ${lang} name`);
  }
};

for (const [i, contact] of (data.emergencyContacts || []).entries()) {
  const where = contact?.id || `emergencyContacts[${i}]`;
  if (!contact || typeof contact !== 'object') { fail(where, 'must be an object'); continue; }
  for (const field of ['id','number','country','sourceName','sourceUrl','sourceCheckedAt','status']) {
    if (typeof contact[field] !== 'string' || !contact[field].trim()) fail(where, `missing ${field}`);
  }
  if (ids.has(contact.id)) fail(where, 'duplicate id');
  ids.add(contact.id);
  checkNames(where, contact.name);
  if (!/^\d{3,6}$/.test(contact.number)) fail(where, 'invalid hotline number');
  if (!validHttps(contact.sourceUrl)) fail(where, 'source URL must be HTTPS');
  if (!validDate(contact.sourceCheckedAt)) fail(where, 'invalid source check date');
  if (contact.status !== 'SOURCE_CONFIRMED_NATIONAL_HOTLINE') fail(where, 'hotline status must be source-confirmed');
}
for (const [i, item] of (data.localDiscoveryCandidates || []).entries()) {
  const where = item?.id || `localDiscoveryCandidates[${i}]`;
  if (!item || typeof item !== 'object') { fail(where, 'must be an object'); continue; }
  for (const field of ['id','category','address','listingSource','listingCheckedAt','verificationStatus','operationalStatus']) {
    if (typeof item[field] !== 'string' || !item[field].trim()) fail(where, `missing ${field}`);
  }
  if (ids.has(item.id)) fail(where, 'duplicate id');
  ids.add(item.id);
  checkNames(where, item.name);
  if (!validDate(item.listingCheckedAt)) fail(where, 'invalid listing check date');
  if (item.verificationStatus !== 'DISCOVERY_ONLY') fail(where, 'local listings must remain DISCOVERY_ONLY');
  if (item.operationalStatus !== 'NOT_VERIFIED') fail(where, 'local operational status must remain NOT_VERIFIED');
  if ('openingHours' in item || 'hours' in item || 'isOpen' in item) fail(where, 'do not publish unverified opening state');
  if (!Array.isArray(item.requiredChecks) || item.requiredChecks.length === 0) fail(where, 'requiredChecks must be non-empty');
}
for (const [i, item] of (data.transportReferences || []).entries()) {
  const where = item?.id || `transportReferences[${i}]`;
  if (!validHttps(item.sourceUrl)) fail(where, 'source URL must be HTTPS');
  if (!validDate(item.sourceCheckedAt)) fail(where, 'invalid source check date');
  if (item.status === 'HISTORICAL_REFERENCE_ONLY' && !/do not|not|no longer|does not|without/i.test(item.note || '')) fail(where, 'historical reference must explicitly warn against treating it as current');
}
if (data.policy?.noInventedData !== true) fail('policy', 'noInventedData must be true');
if (errors.length) {
  console.error(JSON.stringify({status:'FAIL', emergencyContacts:data.emergencyContacts?.length ?? 0, localCandidates:data.localDiscoveryCandidates?.length ?? 0, errors}, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({status:'PASS', emergencyContacts:data.emergencyContacts.length, localCandidates:data.localDiscoveryCandidates.length, transportReferences:data.transportReferences.length, ids:ids.size, localOperationalClaims:0}, null, 2));
