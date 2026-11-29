import type { Metadata } from 'next';
import { verifiedPlaces, zoneLabels, categoryLabels } from '@/lib/registry';

export const metadata: Metadata = { title: 'Explore / استكشف' };

export default function Experiences() {
  const core = verifiedPlaces.filter((place) => place.coverage === 'core');
  const extended = verifiedPlaces.filter((place) => place.coverage === 'extended');
  return (
    <main className="wrap page">
      <div className="eyebrow">EXPLORE / استكشف</div>
      <h1>دليل معالم الأقصر الكبرى</h1>
      <p className="sub">سجل ثنائي اللغة للمواقع الأثرية والمتاحف والمقابر. توثيق هوية المكان لا يعني أن فتحه أو سعره أو خدماته مؤكدة الآن.</p>
      <div className="notice"><b>{verifiedPlaces.length} سجلًا موثق المصدر</b> · {core.length} في النطاق الأساسي · {extended.length} رحلات ممتدة. جميع حالات الدخول في هذا السجل تحتاج تحققًا تشغيليًا منفصلًا.</div>
      <section className="section">
        <h2>الأقصر والضفتان / Core Luxor</h2>
        <div className="grid">
          {core.map((place) => {
            const zone = zoneLabels[place.zone];
            const category = categoryLabels[place.category];
            return <article className="card" key={place.id}>
              <span className="tag">SOURCE CONFIRMED · ACCESS NOT VERIFIED</span>
              <h3>{place.name.ar}</h3>
              <p><b>{place.name.en}</b></p>
              <p>{category?.ar ?? place.category} · {category?.en ?? place.category}</p>
              <p>{zone?.ar ?? place.zone} · {zone?.en ?? place.zone}</p>
              <p>{place.notes}</p>
              <a className="card-link" href={place.sourceUrl} target="_blank" rel="noreferrer">المصدر المرجعي / Source →</a>
            </article>;
          })}
        </div>
      </section>
      <section className="section">
        <h2>الرحلات الممتدة / Extended Excursions</h2>
        <p className="sub">هذه المواقع ليست داخل مركز الأقصر؛ يلزم التحقق من وسيلة الانتقال والوقت قبل إدراجها في يوم واحد.</p>
        <div className="grid">
          {extended.map((place) => {
            const zone = zoneLabels[place.zone];
            const category = categoryLabels[place.category];
            return <article className="card" key={place.id}>
              <span className="tag">EXTENDED · ACCESS NOT VERIFIED</span>
              <h3>{place.name.ar}</h3>
              <p><b>{place.name.en}</b></p>
              <p>{category?.ar ?? place.category} · {zone?.ar ?? place.zone}</p>
              <p>{place.notes}</p>
              <a className="card-link" href={place.sourceUrl} target="_blank" rel="noreferrer">المصدر المرجعي / Source →</a>
            </article>;
          })}
        </div>
      </section>
      <div className="notice">لا تعرض هذه الصفحة سعرًا أو موعدًا غير مربوط بمراجعة تشغيلية حديثة. راجع صفحة فحص الأسعار للمواقع الأربعة التي لها أسعار منشورة محدثة من صفحات الوزارة.</div>
    </main>
  );
}
