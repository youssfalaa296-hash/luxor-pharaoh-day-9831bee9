import { localServiceCandidates, transportReferences } from '@/lib/registry';

export default function Transport() {
  const ferries = localServiceCandidates.filter((item) => item.category === 'public_transport');
  return <main className="wrap page">
    <div className="eyebrow">GO / اتحرك</div>
    <h1>النقل في الأقصر</h1>
    <p className="sub">معلومات مساعدة وليست خدمة حجز أو تسعيرًا مضمونًا. لا نعرض مواعيد عبّارة حية قبل تأكيدها.</p>
    <div className="grid">
      <article className="card"><h3>تاكسي / Taxi</h3><p>اتفق على نقطة الانطلاق والوصول والسعر قبل التحرك. لا يوجد سعر حي موثق داخل المنصة.</p></article>
      <article className="card"><h3>تطبيقات النقل</h3><p>التغطية والتوافر قد يختلفان. راجع التطبيق نفسه قبل الاعتماد عليه.</p></article>
      <article className="card"><h3>العبّارة العامة / Public ferry</h3><p>يوجد مرجع سياحي رسمي يذكر خدمة العبور المحلية، لكنه لا يثبت جدول اليوم أو التعريفة الحالية.</p></article>
    </div>
    <section className="section"><h2>نقاط عبور تحتاج تأكيدًا</h2><div className="grid">{ferries.map((item)=><article className="card" key={item.id}><span className="tag">DISCOVERY ONLY · NOT LIVE</span><h3>{item.name.ar}</h3><p>{item.name.en}</p><p>{item.address}</p><p>تحقق من المرسى الفعلي والتعريفة ومواعيد التشغيل قبل التحرك.</p></article>)}</div></section>
    <section className="section"><h2>المراجع</h2>{transportReferences.map((item)=><article className="card" key={item.id}><span className="tag">{item.status}</span><p>{item.note}</p><a className="card-link" href={item.sourceUrl} target="_blank" rel="noreferrer">المصدر / Source →</a></article>)}</section>
    <div className="notice">لا يوجد حجز نقل فعلي داخل المنصة، ولا نعرض مقدم خدمة على أنه مرخص أو متاح دون تحقق موثق.</div>
  </main>;
}
