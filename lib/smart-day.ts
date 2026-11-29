import { verifiedPlaces } from '@/lib/registry';

export type BuilderInput = {
  duration: '2h' | 'half' | 'full';
  interest: string;
  effort: string;
  kids: boolean;
  avoidCrowds: boolean;
  budget: string;
};

function score(place: (typeof verifiedPlaces)[number], interest: string, kids: boolean) {
  let value = 0;
  if (interest === 'آثار وتاريخ') value += 5;
  if (interest === 'تصوير' && ['temple','temple_complex','royal_tomb','private_tomb','mortuary_temple','monument'].includes(place.category)) value += 5;
  if (interest === 'النيل' && place.zone === 'east_bank') value += 2;
  if (interest === 'تجربة محلية' && place.coverage === 'core') value += 1;
  if (kids && place.category === 'museum') value += 2;
  if (place.coverage === 'core') value += 1;
  return value;
}

export function buildDay(input: BuilderInput) {
  const count = input.duration === '2h' ? 3 : input.duration === 'half' ? 5 : 7;
  const ranked = [...verifiedPlaces]
    .map((place) => ({ place, score: score(place, input.interest, input.kids) }))
    .sort((a, b) => b.score - a.score || a.place.name.ar.localeCompare(b.place.name.ar, 'ar'));
  const selected = ranked.slice(0, count).map(({ place }) => place);
  const zones = [...new Set(selected.map((place) => place.zone))];
  const notes = [
    'هذه قائمة ترشيحات أولية وليست مسارًا ملاحيًا محسوبًا أو جدولًا مضمونًا.',
    'لم تُربط الإحداثيات الدقيقة أو أزمنة الانتقال بعد؛ لا تفترض أن ترتيب البطاقات هو أفضل ترتيب جغرافي.',
    'المواقع خارج المركز (دندرة وإسنا والطود والمعلا) تحتاج تخطيط انتقال منفصلًا.',
    'حالة فتح كل مقبرة أو منطقة فرعية تحتاج تأكيدًا يوم الزيارة؛ توثيق المكان لا يثبت فتحه الآن.',
    'لا تتوفر بيانات ازدحام مباشرة؛ اختيار تقليل الزحام لا يعني أن النظام يعرف كثافة الزوار.',
    'مقارنة الميزانية غير مكتملة: الأسعار المنشورة متاحة لأربعة مواقع قديمة فقط ويجب التحقق منها قبل الدفع.',
  ];
  if (input.effort === 'خفيف') notes.push('اختر موقعًا أو موقعين فقط بعد التحقق من المسافة والظل والجلوس؛ بيانات الجهد البدني غير مكتملة.');
  if (input.kids) notes.push('مع الأطفال: اسأل عن دورات المياه والظل والمسافة الفعلية وقيود الحركة قبل اعتماد أي موقع.');
  if (input.avoidCrowds) notes.push('لا توجد بيانات ازدحام حية، لذلك لا يمكن ضمان زيارة هادئة.');
  if (input.budget !== 'مرن') notes.push('لا يمكن ضمان أن هذه القائمة تقع ضمن الميزانية حتى يتم التحقق من تذاكر كل موقع ووسائل الانتقال.');
  return { selected, zones, notes, status: 'SUGGESTIONS_ONLY' as const };
}
