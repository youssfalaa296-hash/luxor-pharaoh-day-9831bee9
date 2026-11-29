import Link from 'next/link';
import { emergencyContacts } from '@/lib/registry';

export default function Emergency() {
  return <main className="wrap page">
    <div className="eyebrow">EMERGENCY / طوارئ</div>
    <h1>لو حصلت مشكلة الآن</h1>
    <p className="sub">في الخطر الفوري اتصل بالجهة المختصة مباشرة. LUXOR PHARAOH DAY ليست جهة طوارئ ولا تحل محل الجهات الرسمية.</p>
    <div className="grid emergency-grid">
      {emergencyContacts.map((contact) => <article className="card emergency-card" key={contact.id}>
        <span className="tag">OFFICIAL NATIONAL HOTLINE</span>
        <h2>{contact.number}</h2>
        <h3>{contact.name.ar} / {contact.name.en}</h3>
        <a className="btn" href={`tel:${contact.number}`}>اتصال / Call</a>
        <a className="card-link" href={contact.sourceUrl} target="_blank" rel="noreferrer">مصدر الرقم / Source →</a>
      </article>)}
    </div>
    <section className="section"><h2>عند الاتصال</h2><div className="list"><div>اذكر موقعك أو أقرب علامة واضحة.</div><div>اشرح ما حدث وعدد الأشخاص المتأثرين.</div><div>اتبع تعليمات الجهة المختصة.</div></div></section>
    <section className="section"><h2>مهم</h2><p className="sub">الأرقام منشورة في دليل هيئة تنشيط السياحة. لا نقدم ضمانًا بأن الاتصال أو تغطية الشبكة متاحان من كل موقع.</p><div className="actions"><Link className="btn alt" href="/help">مساعدة</Link><Link className="btn alt" href="/report-issue">إبلاغ عن مشكلة</Link></div></section>
  </main>;
}
