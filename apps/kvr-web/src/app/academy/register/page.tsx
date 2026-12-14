export default function Register(){
  const inp = {width:'100%',padding:12,border:'1px solid #DCE2E9',borderRadius:12,fontSize:15} as const;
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
        <form style={{background:'#fff',padding:20,borderRadius:16,border:'1px solid #DCE2E9',display:'grid',gap:12,marginTop:16}}>
          <input placeholder="الاسم الكامل *" style={inp} required />
          <input placeholder="اسم الشركة / النشاط *" style={inp} required />
          <select style={inp} defaultValue=""><option value="" disabled>نوع النشاط *</option><option>مصنع</option><option>مورّد</option><option>موزّع</option><option>مشتري / عميل</option><option>خدمات لوجستية</option></select>
          <input placeholder="الإيميل *" type="email" style={inp} required />
          <input placeholder="الموبايل *" type="tel" style={inp} required />
          <textarea placeholder="رسالتك (اختياري)" rows={3} style={inp} />
          <button style={{background:'#0A0A0A',color:'#fff',padding:14,borderRadius:12,fontWeight:800,fontSize:16,border:'none'}}>أرسل طلب التسجيل ←</button>
          <small style={{textAlign:'center',color:'#60656F'}}>بالضغط على أرسل - أنت توافق على التواصل معك من فريق KVRAT.ai</small>
        </form>
      </section>
    </main>
  );
}
