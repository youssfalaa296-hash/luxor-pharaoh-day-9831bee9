import placeRegistry from '@/data/place-registry.v1.json';
import visitorSupport from '@/data/visitor-support.v1.json';
import restStops from '@/data/rest-stops.v1.json';

export type PlaceRecord = (typeof placeRegistry.places)[number];
export type DiscoveryCandidate = (typeof placeRegistry.discoveryCandidates)[number];
export type EmergencyContact = (typeof visitorSupport.emergencyContacts)[number];
export type LocalServiceCandidate = (typeof visitorSupport.localDiscoveryCandidates)[number];

export const verifiedPlaces = placeRegistry.places;
export const discoveryCandidates = placeRegistry.discoveryCandidates;
export const emergencyContacts = visitorSupport.emergencyContacts;
export const localServiceCandidates = visitorSupport.localDiscoveryCandidates;
export const transportReferences = visitorSupport.transportReferences;
export const publicRestStops = restStops.publicSpaces;

export const zoneLabels: Record<string, { ar: string; en: string }> = {
  east_bank: { ar: 'البر الشرقي', en: 'East Bank' },
  west_bank: { ar: 'البر الغربي', en: 'West Bank' },
  valley_of_kings: { ar: 'وادي الملوك', en: 'Valley of the Kings' },
  east_bank_karnak: { ar: 'منطقة الكرنك', en: 'Karnak area' },
  north_excursion: { ar: 'رحلة شمال الأقصر', en: 'North of Luxor excursion' },
  south_excursion: { ar: 'رحلة جنوب الأقصر', en: 'South of Luxor excursion' },
};

export const categoryLabels: Record<string, { ar: string; en: string }> = {
  temple: { ar: 'معبد', en: 'Temple' },
  temple_complex: { ar: 'مجمع معابد', en: 'Temple complex' },
  archaeological_route: { ar: 'طريق أثري', en: 'Archaeological route' },
  museum: { ar: 'متحف', en: 'Museum' },
  royal_necropolis: { ar: 'جبانة ملكية', en: 'Royal necropolis' },
  royal_tomb: { ar: 'مقبرة ملكية', en: 'Royal tomb' },
  private_tomb: { ar: 'مقبرة خاصة', en: 'Private tomb' },
  private_tombs: { ar: 'مقابر خاصة', en: 'Private tombs' },
  mortuary_temple: { ar: 'معبد جنائزي', en: 'Mortuary temple' },
  monument: { ar: 'أثر', en: 'Monument' },
  archaeological_village_and_tombs: { ar: 'قرية أثرية ومقابر', en: 'Archaeological village and tombs' },
  necropolis: { ar: 'جبانة أثرية', en: 'Necropolis' },
  public_promenade: { ar: 'ممشى عام', en: 'Public promenade' },
  public_square: { ar: 'ساحة عامة', en: 'Public square' },
  garden: { ar: 'حديقة', en: 'Garden' },
  public_toilet: { ar: 'دورة مياه', en: 'Public toilet' },
};
