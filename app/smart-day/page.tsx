'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { buildDay } from '@/lib/smart-day';
import { categoryLabels, zoneLabels } from '@/lib/registry';

const interests = ['آثار ومعابد','تصوير','مقابر ملكية','مقابر النبلاء','متاحف','رحلات خارج الأقصر'];
const durations = ['2h','half','full'] as const;
export default function SmartDay() {
  const [duration,setDuration] = useState<typeof durations[number]>('half');
  const [interest,setInterest] = useState(interests[0]);
  const [effort,setEffort] = useState('متوسط');
  const [kids,setKids] = useState(false);
  const [avoid,setAvoid] = useState(false);
  const [budget,setBudget] = useState('مرن');
  const plan = useMemo(() => buildDay({duration,interest,effort,kids,avoidCrowds:avoid,budget}),[duration,interest,effort,kids,avoid,budget]);
  return <main className="wrap page">
    <div className="eyebrow">SMART DAY BUILDER / بناء اليوم الذكي</div>
    <h1>اكتشف اختيارات تناسب يومك</h1>
    <p className="lead">نقترح أماكن من سجل موثق المصدر، ونوضح ما لا نعرفه. هذه ليست ملاحة حية ولا وعدًا بإمكانية زيارة كل مكان.</p>
    <section className="panel">
      <div className="field"><label>المدة المتاحة / Time window</label><div className="choice-row">{durations.map(x=><button type="button" className={duration===x?'choice active':'choice'} onClick={()=>setDuration(x)} key={x}>{x==='2h'?'ساعتان':x==='half'?'نصف يوم':'يوم كامل'}</button>)}</div></div>
      <div className="field"><label>الاهتمام / Interest</label><div className="choice-row">{interests.map(x=><button type="button" className={interest===x?'choice active':'choice'} onClick={()=>setInterest(x)} key={x}>{x}</button>)}</div></div>
      <div className="field"><label>المجهود / Effort preference</label><div className="choice-row">{['خفيف','متوسط','مفتوح'].map(x=><button type="button" className={effort===x?'choice active':'choice'} onClick={()=>setEffort(x)} key={x}>{x}</button>)}</div></div>
      <label className="check-row"><input type="checkbox" checked={kids} onChange={e=>setKids(e.target.checked)}/> معنا أطفال / Family Mode</label>
      <label className="check-row"><input type="checkbox" checked={avoid} onChange={e=>setAvoid(e.target.checked)}/> أفضّل تقليل الزحام / Avoid crowds</label>
      <div className="field"><label htmlFor="budget">الميزانية / Budget</label><select id="budget" value={budget} onChange={e=>setBudget(e.target.value)}><option>مرن</option><option>اقتصادي</option><option>أريد أقل تكلفة ممكنة</option></select></div>
    </section>
    <section className="section">
      <h2>اقتراحاتك / Suggested places</h2>
      <div className="notice">الحالة: اقتراحات أولية فقط · لا يوجد ترتيب جغرافي أو حساب انتقال مؤكد.</div>
      <div className="grid">{plan.selected.map((place,i)=>{
        const category=categoryLabels[place.category],zone=zoneLabels[place.zone];
        return <article className="card" key={place.id}>
          <span className="tag">SUGGESTION {i+1} · NOT A LIVE ROUTE</span>
          <h3>{place.name.ar}</h3><p><b>{place.name.en}</b></p>
          <p>{category?.ar ?? place.category} · {zone?.ar ?? place.zone}</p>
          <p>{place.notes}</p>
          <a className="card-link" href={place.sourceUrl} target="_blank" rel="noreferrer">افتح المصدر الرسمي →</a>
        </article>;
      })}</div>
      <h3>قبل اعتماد اليوم</h3><ul>{plan.notes.map(note=><li key={note}>{note}</li>)}</ul>
      <div className="actions"><Link className="btn" href="/experiences">كل المعالم / Explore all</Link><Link className="btn alt" href="/transport">راجع التنقل / Transport</Link><Link className="btn alt" href="/plan">احفظ خطتي / Save Plan</Link></div>
    </section>
  </main>;
}
