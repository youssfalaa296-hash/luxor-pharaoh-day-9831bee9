import { emergencyContacts, localServiceCandidates, publicRestStops, categoryLabels, zoneLabels } from '@/lib/registry';

const labels: Record<string, string> = {
  hospital: 'مستشفى / Hospital',
  pharmacy: 'صيدلية / Pharmacy',
  public_transport: 'نقل عام / Public transport',
  visitor_facility: 'مرفق زوار / Visitor facility',
};

export default function Services() {
  return <main className="wrap page">
    <div className="eyebrow">VISITOR SUPPORT / خدمات الزائر</div>
    <h1>المساعدة والراحة أثناء يومك</h1>
    <p className="sub">دليل مساعد للخدمات القريبة. أرقام الطوارئ الوطنية موثقة من هيئة تنشيط السياحة؛ أما بيانات المنشآت المحلية فهي نقاط بحث تحتاج اتصالًا مباشرًا قبل الاعتماد عليها.</p>
    <section className="section">
      <h2>أرقام المساعدة الرسمية / Official hotlines</h2>
      <div className="grid">{emergencyContacts.map((item) => <article className="card" key={item.id}>
        <span className="tag">OFFICIAL NATIONAL HOTLINE</span>
        <h3>{item.name.ar}</h3><p>{item.name.en}</p><h2>{item.number}</h2>
        <a className="btn alt" href={`tel:${item.number}`}>اتصال / Call</a>
        <a className="card-link" href={item.sourceUrl} target="_blank" rel="noreferrer">مصدر الرقم →</a>
      </article>)}</div>
    </section>
    <section className="section">
      <h2>أماكن عامة للراحة / Public rest spaces</h2>
      <p className="sub">نفصل بين الأماكن العامة والخدمات التجارية. المرافق المذكورة في المصادر تحتاج مراجعة ميدانية قبل أن نضمن وجود مقاعد أو ظل أو دورات مياه أو سهولة وصول.</p>
      <div className="grid">{publicRestStops.map((item) => <article className="card" key={item.id}>
        <span className="tag">{item.publicStatus} · ACCESS NOT VERIFIED</span>
        <h3>{item.name.ar}</h3><p><b>{item.name.en}</b></p>
        <p>{categoryLabels[item.category]?.ar ?? item.category} · {zoneLabels[item.zone]?.ar ?? item.zone}</p>
        {item.reportedAmenities.length > 0 ? <p>المرافق التي ورد ذكرها بالمصدر: {item.reportedAmenities.join('، ')}.</p> : <p>لم تُثبت مرافق محددة بعد.</p>}
        <p>{item.notes}</p>
        <details><summary>ما الذي يجب فحصه ميدانيًا؟</summary><ul>{item.fieldChecks.map((check) => <li key={check}>{check}</li>)}</ul></details>
        {item.sourceUrl ? <a className="card-link" href={item.sourceUrl} target="_blank" rel="noreferrer">المصدر / Source →</a> : <p className="sub">مصدر استكشافي محلي؛ يحتاج توثيقًا إضافيًا.</p>}
      </article>)}</div>
    </section>
    <section className="section">
      <h2>منشآت وخدمات محلية / Local service leads</h2>
      <div className="notice">الحالة لكل العناصر التالية: دليل اكتشاف فقط · لم يتم تأكيد ساعات العمل أو توافر الخدمة أو الاستجابة للطوارئ. اتصل أولًا، وإذا كانت الحالة طارئة استخدم رقم الطوارئ الوطني.</div>
      <div className="grid">{localServiceCandidates.map((item) => <article className="card" key={item.id}>
        <span className="tag">DISCOVERY ONLY · CALL TO CONFIRM</span>
        <h3>{item.name.ar}</h3><p><b>{item.name.en}</b></p>
        <p>{labels[item.category] ?? item.category}</p>
        <p>{item.address}</p>
        {item.phone ? <p>رقم مدرج: <a href={`tel:${item.phone.replace(/[^+0-9]/g,'')}`}>{item.phone}</a></p> : <p>رقم الهاتف غير متاح في سجل الاكتشاف.</p>}
        <details><summary>ما الذي يجب تأكيده؟</summary><ul>{item.requiredChecks.map((check) => <li key={check}>{check}</li>)}</ul></details>
      </article>)}</div>
    </section>
  </main>;
}
