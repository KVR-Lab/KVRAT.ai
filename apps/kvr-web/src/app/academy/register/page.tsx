"use client";
import { useState, type FormEvent } from "react";
export default function Register(){
  const inp = {width:'100%',padding:12,border:'1px solid #DCE2E9',borderRadius:12,fontSize:15} as const;
  const [form,setForm]=useState({fullName:"",company:"",activity:"",email:"",phone:"",city:"",jobTitle:"",message:"",privacy:false});
  const [notice,setNotice]=useState(""); const [busy,setBusy]=useState(false);
  const up=(k:string,v:string|boolean)=>setForm(c=>({...c,[k]:v}));
  async function submit(e:FormEvent){e.preventDefault(); if(busy) return; setBusy(true); setNotice("");
    try{
      const r=await fetch("/api/suppliers",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        contactPerson:form.fullName, jobTitle:form.jobTitle||"صاحب نشاط", companyName:form.company, businessType:form.activity,
        phone:form.phone, whatsapp:form.phone, email:form.email, governorate:"", city:form.city,
        website:"", products:"", productCategories:[], coverage:"", notes:form.message,
        privacyConsent:form.privacy, contactConsent:true
      })});
      const j=await r.json().catch(()=>null);
      if(!r.ok){setNotice(j?.error||"تعذر الحفظ - حاول تاني"); return;}
      setNotice("تم حفظ بياناتك بنجاح ✅ سيتواصل معك فريق KVRAT.ai");
      setForm({fullName:"",company:"",activity:"",email:"",phone:"",city:"",jobTitle:"",message:"",privacy:false});
    }catch{setNotice("تعذر الاتصال - حاول تاني");}
    finally{setBusy(false);}
  }
  return (
    <main dir="rtl" style={{fontFamily:'Inter, Segoe UI, Arial',background:'#F8FAFC',minHeight:'100vh',color:'#0A0A0A'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 16px',borderBottom:'1px solid #DCE2E9',maxWidth:1200,margin:'auto',background:'#fff'}}>
        <a href="/academy" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:900,fontSize:20}}>KVRAT<span style={{color:'#FF6B00'}}>.ai</span></a>
        <a href="/academy" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700}}>← العودة للموقع</a>
      </header>
      <section style={{maxWidth:600,margin:'auto',padding:'28px 16px'}}>
        <div style={{fontSize:12,fontWeight:800,color:'#00A8CC',textAlign:'center'}}>KVRAT.AI - سجّل الآن</div>
        <h1 style={{textAlign:'center',fontSize:32}}>سجّل نشاطك في منظومة KVRAT.ai</h1>
        <p style={{textAlign:'center',color:'#60656F'}}>سجّل بياناتك - وهنرجعلك بكل التفاصيل - دي صفحة جوة الموقع.</p>
        <form onSubmit={submit} style={{background:'#fff',padding:20,borderRadius:16,border:'1px solid #DCE2E9',display:'grid',gap:12,marginTop:16}}>
          <input placeholder="الاسم الكامل *" style={inp} required value={form.fullName} onChange={e=>up("fullName",e.target.value)} />
          <input placeholder="اسم الشركة / النشاط *" style={inp} required value={form.company} onChange={e=>up("company",e.target.value)} />
          <select style={inp} required value={form.activity} onChange={e=>up("activity",e.target.value)}><option value="" disabled>نوع النشاط *</option><option>مصنع</option><option>مورّد</option><option>موزّع</option><option>مشتري / عميل</option><option>خدمات لوجستية</option></select>
          <input placeholder="المدينة *" style={inp} required value={form.city} onChange={e=>up("city",e.target.value)} />
          <input placeholder="الوظيفة - مثال: صاحب مصنع" style={inp} value={form.jobTitle} onChange={e=>up("jobTitle",e.target.value)} />
          <input placeholder="الإيميل *" type="email" style={inp} required value={form.email} onChange={e=>up("email",e.target.value)} />
          <input placeholder="الموبايل *" type="tel" style={inp} required value={form.phone} onChange={e=>up("phone",e.target.value)} />
          <textarea placeholder="رسالتك (اختياري)" rows={3} style={inp} value={form.message} onChange={e=>up("message",e.target.value)} />
          <label style={{display:'flex',gap:8,fontSize:14}}><input type="checkbox" checked={form.privacy} onChange={e=>up("privacy",e.target.checked)} required /> أوافق على التواصل معي من فريق KVRAT.ai *</label>
          <button disabled={busy} style={{background:'#0A0A0A',color:'#fff',padding:14,borderRadius:12,fontWeight:800,fontSize:16,border:'none',opacity:busy?0.6:1}}>{busy?"جاري الحفظ...":"أرسل طلب التسجيل ←"}</button>
          {notice && <div style={{textAlign:'center',fontWeight:700,padding:10,background:'#EFFDF5',borderRadius:10}}>{notice}</div>}
          <small style={{textAlign:'center',color:'#60656F'}}>بالضغط على أرسل - أنت توافق على التواصل معك من فريق KVRAT.ai</small>
        </form>
      </section>
    </main>
  );
}
