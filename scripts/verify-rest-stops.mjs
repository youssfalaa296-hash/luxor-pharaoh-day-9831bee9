import fs from 'node:fs';

const data = JSON.parse(fs.readFileSync('data/rest-stops.v1.json', 'utf8'));
const errors = [];
const ids = new Set();
const fail = (where, message) => errors.push(`${where}: ${message}`);
const today = (() => {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone:'Africa/Cairo', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date());
  const part = (type) => parts.find((item) => item.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
})();
const validDate = (value) => typeof value === 'string' && /^\\d{4}-\\d{2}-\\d{2}$/.test(value) && value <= today;
const validHttps = (value) => {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
};
for (const [i, item] of (data.publicSpaces || []).entries()) {
  const where = item?.id || `publicSpaces[${i}]`;
  if (!item || typeof item !== 'object') { fail(where, 'must be an object'); continue; }
  for (const field of ['id','category','zone','coverage','publicStatus','sourceType','sourceName','sourceCheckedAt','amenitiesStatus','currentAccessStatus','restSuitabilityStatus','notes']) {
    if (typeof item[field] !== 'string' || !item[field].trim()) fail(where, `missing ${field}`);
  }
  if (ids.has(item.id)) fail(where, 'duplicate id');
  ids.add(item.id);
  for (const lang of ['ar','en']) if (typeof item.name?.[lang] !== 'string' || !item.name[lang].trim()) fail(where, `missing ${lang} name`);
  if (!validDate(item.sourceCheckedAt)) fail(where, 'sourceCheckedAt must be a valid non-future Africa/Cairo date');
  if (!Array.isArray(item.reportedAmenities) || !Array.isArray(item.fieldChecks) || item.fieldChecks.length === 0) fail(where, 'reportedAmenities and non-empty fieldChecks are required');
  if (item.publicStatus === 'DISCOVERY_ONLY') {
    if (item.sourceUrl !== null) fail(where, 'discovery-only candidate must not invent a source URL');
  } else if (!validHttps(item.sourceUrl)) fail(where, 'source-confirmed item requires an HTTPS source URL');
  if (item.currentAccessStatus !== 'NOT_VERIFIED') fail(where, 'current access must remain NOT_VERIFIED');
  if (item.restSuitabilityStatus !== 'NOT_FIELD_VERIFIED' && item.restSuitabilityStatus !== 'NOT_APPLICABLE') fail(where, 'rest suitability must not be claimed without field verification');
}
const discoveryOnly = (data.publicSpaces || []).filter((item) => item.publicStatus === 'DISCOVERY_ONLY').length;
if (data.policy?.noInventedData !== true) fail('policy', 'noInventedData must be true');
if (data.discoveryOnlyCount !== discoveryOnly) fail('discoveryOnlyCount', 'count does not match actual discovery-only records');
if (errors.length) {
  console.error(JSON.stringify({status:'FAIL', publicSpaces:data.publicSpaces?.length ?? 0, discoveryOnly, errors}, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({status:'PASS', publicSpaces:data.publicSpaces.length, discoveryOnly, sourceConfirmed:data.publicSpaces.length-discoveryOnly, currentAccessClaims:0, restSuitabilityClaims:0}, null, 2));
