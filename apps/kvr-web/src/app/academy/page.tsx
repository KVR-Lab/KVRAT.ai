export default function AcademyPage() {
  const paths = [
    {icon:"🏭",title:"أكاديمية المصانع",items:["التعرف على منظومة KVRAT.ai.","تسجيل المصنع وإنشاء ملف النشاط.","إضافة المنتجات والكتالوج.","إدارة بيانات المنتجات.","استقبال الطلبات التجارية.","التعامل مع الموزعين والعملاء."],btn:"استكشف مسار المصانع ←"},
    {icon:"📦",title:"أكاديمية الموردين والموزعين",items:["التسجيل وإنشاء الحساب.","استكمال بيانات الشركة.","إضافة المنتجات.","إدارة عروض الأسعار.","استقبال طلبات الشراء.","بناء علاقات تجارية جديدة."],btn:"استكشف مسار الموردين ←"},
    {icon:"🛒",title:"أكاديمية العملاء والمشترين",items:["إنشاء حساب المشتري.","البحث عن المنتجات.","اكتشاف الموردين والمصانع.","مقارنة العروض.","إرسال طلبات الشراء.","متابعة الطلبات."],btn:"استكشف مسار العملاء ←"},
    {icon:"🚚",title:"أكاديمية الشحن واللوجستيات",items:["التعرف على نظام الشحن.","إدارة طلبات التوصيل.","متابعة عمليات النقل.","تحديث حالة الشحنات.","إدارة التسليم.","التنسيق بين أطراف العملية."],btn:"استكشف مسار اللوجستيات ←"},
    {icon:"📦",title:"أكاديمية إدارة المنتجات",items:["إضافة المنتجات.","تصنيف المنتجات.","إدارة المواصفات.","تنظيم الكتالوج.","إدارة الصور والبيانات.","تحديث معلومات المنتجات."],btn:"استكشف مسار المنتجات ←"},
    {icon:"🤖",title:"أكاديمية الذكاء الاصطناعي",items:["التعرف على KVR AI.","فهم تحليل الأعمال.","تنظيم المعلومات التجارية.","دعم القرارات.","اكتشاف فرص التطوير.","استخدام الأدوات الذكية داخل المنظومة."],btn:"استكشف مسار الذكاء الاصطناعي ←"},
  ];
  const b2b = ["كيف تسجل مصنعك؟","كيف تصبح مورداً؟","كيف تنضم كموزع؟","كيف تضيف منتجاتك؟","كيف تنشئ كتالوج منتجاتك؟","كيف تستقبل طلبات الشراء؟","كيف تدير عروض الأسعار؟","كيف تتابع التعاملات التجارية؟","كيف تعمل آلية التحقق؟","كيف تتم إدارة عمليات الطلب والدفع؟"];
  const b2c = ["كيف تنشئ حسابك؟","كيف تبحث عن منتج؟","كيف تختار المورد المناسب؟","كيف تقارن المنتجات؟","كيف تطلب عرض سعر؟","كيف تنشئ طلب شراء؟","كيف تتابع طلبك؟","كيف تتم عملية الشحن؟","كيف تعمل سياسات الإرجاع؟","كيف تتعامل مع الضمان والدعم؟"];
  const faq = [
    ["ما هي أكاديمية KVRAT.ai؟","مركز المعرفة والتعليم الخاص بمنظومة KVRAT.ai، ويهدف إلى مساعدة المصانع والموردين والعملاء وشركاء الخدمات على فهم المنصة."],
    ["هل يمكنني التعلم قبل التسجيل؟","نعم، يمكن إتاحة المحتوى التعريفي والأدلة العامة للزوار دون الحاجة إلى حساب."],
    ["هل توجد مسارات للمصانع؟","نعم، يوجد مسار مخصص للتعرف على التسجيل وإدارة المنتجات والطلبات التجارية."],
    ["هل توجد مسارات للعملاء؟","نعم، تتضمن أدلة البحث عن المنتجات والتعامل مع الموردين وإدارة المشتريات."],
    ["هل تقدم الأكاديمية فيديوهات تعليمية؟","يخصص المركز قسماً للفيديوهات والشروحات المرئية بحسب المحتوى الذي يتم نشره."],
    ["هل المحتوى متاح باللغة العربية؟","الواجهة والمحتوى الأساسي موجهان للمستخدم العربي، مع إمكانية إضافة لغات أخرى مستقبلاً."],
    ["كيف أحصل على المساعدة؟","يمكنك التواصل مع قنوات الدعم الرسمية المتاحة داخل منظومة KVRAT.ai."],
  ];
  const card = {border:'1px solid #DCE2E9',borderRadius:20,padding:18,background:'#F8FAFC'};
  const h2 = {fontSize:26,fontWeight:900,textAlign:'center' as const};
  return (
    <main dir="rtl" style={{fontFamily:'Cairo, sans-serif',background:'#F8FAFC',color:'#0A0A0A',lineHeight:1.8}}>
      
<style>{`
@media (max-width: 720px){
  /* هيدر الأكاديمية - سطرين */
  header{flex-direction:column !important; align-items:flex-start !important; gap:8px !important; padding:12px !important; overflow:hidden !important;}
  /* اللوجو - سطر لوحده - كامل */
  header > div{order:1 !important; width:100% !important; flex:none !important; min-width:0 !important;} header nav{order:2 !important;}
  header > div div{font-size:20px !important; white-space:nowrap !important;}
  /* المنيو - سطر واحد - بيتحرك */
  header nav, header > div:last-child, header div[style*="flex"]{display:flex !important; flex-wrap:nowrap !important; overflow-x:auto !important; width:100% !important; gap:14px !important; padding-bottom:4px !important; scrollbar-width:none !important;}
  header nav a, header a{white-space:nowrap !important; font-size:13px !important; flex-shrink:0 !important;}
}
`}</style>

      <header className="site-head">
        <div className="site-head-top">
          <a href="/academy" style={{textDecoration:'none',color:'#0A0A0A'}}><div style={{fontWeight:900,fontSize:22,lineHeight:1}}>KVRAT<span style={{color:'#FF6B00'}}>.ai</span></div><div style={{fontSize:11,color:'#60656F'}}>منظومة أعمال مترابطة</div></a>
          <a href="/academy/register" style={{background:"#0A0A0A",color:"#fff",padding:"10px 16px",borderRadius:12,textDecoration:"none",fontWeight:800,whiteSpace:"nowrap",fontSize:14}}>سجّل الآن ←</a>
        </div>
        <nav className="site-head-nav"><a href="/academy">الرئيسية</a><a href="#paths">المسارات التعليمية</a><a href="#library">مكتبة المعرفة</a><a href="#guides">الأدلة الإرشادية</a><a href="#videos">الفيديوهات التعليمية</a><a href="#faq">الأسئلة الشائعة</a></nav>
      </header>
      <section style={{padding:'28px 18px',textAlign:'center',maxWidth:800,margin:'auto'}}>
        <div style={{fontSize:12,fontWeight:800,color:'#00A8CC'}}>KVRAT.AI LEARNING CENTER</div>
        <h1 style={{fontSize:36,fontWeight:900}}>تعلّم التجارة.<br/>وطوّر أعمالك.</h1>
        <p>اكتشف كيف تعمل منظومة KVRAT.ai، وتعلم إدارة المنتجات والموردين والمشتريات والخدمات اللوجستية من خلال مركز تعليمي يجمع المعرفة والأدوات والإرشادات في مكان واحد.</p>
        <p>نساعد المصانع والموردين والتجار والعملاء على فهم التجارة الرقمية، والاستفادة من فرص التعاون داخل شبكة أعمال مترابطة.</p>
        <p style={{fontSize:13,marginTop:10}}>✓ تعلم خطوة بخطوة &nbsp; ✓ أدلة عملية للأعمال &nbsp; ✓ مسارات للموردين والعملاء &nbsp; ✓ معرفة التجارة والخدمات اللوجستية</p>
        <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap',marginTop:16}}>
          <a href="#paths" style={{background:"#0A0A0A",color:"#fff",padding:"12px 20px",borderRadius:12,textDecoration:"none",fontWeight:800}}>ابدأ التعلم ←</a>
          <a href="/academy/register" style={{background:"#fff",color:"#0A0A0A",border:"1px solid #DCE2E9",padding:"12px 20px",borderRadius:12,textDecoration:"none",fontWeight:800}}>سجّل الآن</a>
        </div>
        <div style={{marginTop:16,fontSize:13,fontWeight:700,color:"#60656F"}}>مصنع · مورّد · موزّع · مشتري · خدمات لوجستية</div>
      </section>
      <section style={{background:'#F5F7FA',padding:'22px 16px'}}><div style={{maxWidth:1200,margin:'auto'}}><div style={{fontSize:12,fontWeight:800,color:'#00A8CC',textAlign:'center'}}>KNOWLEDGE & EDUCATION</div><h2 style={h2}>المعرفة التي تساعدك على النمو.</h2><p style={{textAlign:'center',color:'#60656F'}}>أكاديمية KVRAT.ai هي مركز تعليمي مخصص لمساعدة جميع أطراف منظومة التجارة والصناعة على فهم الأدوات والخدمات والعمليات الرقمية. سواء كنت مصنعاً أو مورداً أو موزعاً أو مشترياً أو مقدم خدمات لوجستية، ستجد محتوى تعليمياً يساعدك على فهم خطوات العمل وتطوير طريقة إدارة نشاطك التجاري.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:12,marginTop:14}}><div style={card}><h3>1. تعلّم</h3><p>تعرف على المنظومة وخدماتها من خلال أدلة ودروس منظمة.</p></div><div style={card}><h3>2. طبّق</h3><p>افهم خطوات التسجيل وإدارة المنتجات والطلبات والتعاملات التجارية.</p></div><div style={card}><h3>3. تطوّر</h3><p>اكتسب المعرفة اللازمة لتوسيع أعمالك والاستفادة من فرص السوق.</p></div></div></div></section>
      <section id="paths" style={{maxWidth:1200,margin:'auto',padding:'22px 16px'}}><div style={{fontSize:12,fontWeight:800,color:'#00A8CC',textAlign:'center'}}>LEARNING PATHS</div><h2 style={h2}>اختر المسار المناسب لأعمالك.</h2><p style={{textAlign:'center',color:'#60656F'}}>محتوى تعليمي منظم حسب طبيعة عملك ودورك داخل منظومة KVRAT.ai.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:12,marginTop:14}}>{paths.map(p=>(<div key={p.title} style={card}><div style={{fontSize:28}}>{p.icon}</div><h3>{p.title}</h3><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul><a href="#library" style={{color:'#0A0A0A',fontWeight:800}}>{p.btn}</a></div>))}</div></section>
      <section id="library" style={{background:'#F5F7FA',padding:'22px 16px'}}><div style={{maxWidth:1200,margin:'auto'}}><div style={{fontSize:12,fontWeight:800,color:'#00A8CC',textAlign:'center'}}>KNOWLEDGE LIBRARY</div><h2 style={h2}>كل ما تحتاج معرفته في مكان واحد.</h2><p style={{textAlign:'center',color:'#60656F'}}>مكتبة KVRAT.ai تجمع الأدلة الإرشادية والمحتوى التعليمي والمواد المرجعية التي تساعدك على فهم التجارة الرقمية وسلاسل الإمداد وإدارة الأعمال.</p><input placeholder="⌕ ابحث عن درس أو دليل أو موضوع..." style={{width:'100%',padding:12,border:'1px solid #DCE2E9',borderRadius:12,marginTop:10}}/><p style={{textAlign:'center',fontSize:13,marginTop:8}}>الكل · المصانع · الموردون · الموزعون · العملاء · المنتجات · المشتريات · الشحن · الذكاء الاصطناعي</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:12,marginTop:12}}><div style={card}><h3>1. الأدلة الإرشادية</h3><p>شرح تفصيلي للخطوات والإجراءات داخل المنظومة.</p></div><div style={card}><h3>2. الدروس التعليمية</h3><p>محتوى منظم لفهم وظائف وخدمات KVRAT.ai.</p></div><div style={card}><h3>3. الفيديوهات</h3><p>شروحات مرئية تساعدك على فهم طريقة الاستخدام.</p></div><div style={card}><h3>4. الأسئلة والأجوبة</h3><p>إجابات واضحة عن أهم الاستفسارات المتعلقة بالمنصة.</p></div><div style={card}><h3>5. المستندات والملفات</h3><p>مواد مرجعية قابلة للقراءة والتنزيل عند توفرها.</p></div></div></div></section>
      <section id="videos" style={{maxWidth:1200,margin:'auto',padding:'22px 16px'}}><h2 style={h2}>شاهد وتعلّم مع KVRAT.ai.</h2><p style={{textAlign:'center',color:'#60656F'}}>شروحات مرئية تساعدك على التعرف على المنصة وفهم أدواتها وخدماتها خطوة بخطوة.</p><p style={{textAlign:'center',fontSize:13}}>البداية مع KVRAT.ai · تسجيل الشركات · إدارة المنتجات · إدارة الطلبات · عمليات الشحن · استخدام الذكاء الاصطناعي</p><div style={{textAlign:'center',marginTop:10}}><a href="#videos" style={{background:'#FFFFFF',color:'#0A0A0A',border:'1px solid #DCE2E9',padding:'10px 16px',borderRadius:12,textDecoration:'none',fontWeight:800}}>استكشف جميع الفيديوهات ←</a></div></section>
      <section style={{maxWidth:1200,margin:'auto',padding:'22px 16px'}}><h2 style={h2}>ابدأ رحلتك في ثلاث خطوات.</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:12,marginTop:14}}><div style={card}><h3>1. انضم</h3><p>أنشئ حسابك وحدد نوع نشاطك داخل منظومة KVRAT.ai.</p></div><div style={card}><h3>2. تعلّم</h3><p>اختر المسار التعليمي المناسب وتعرف على الأدوات والخدمات.</p></div><div style={card}><h3>3. انطلق</h3><p>ابدأ استخدام خدمات المنظومة وتطوير أعمالك.</p></div></div></section>
      <section id="faq" style={{maxWidth:1200,margin:'auto',padding:'22px 16px'}}><h2 style={h2}>الأسئلة الشائعة</h2>{faq.map(f=>(<div key={f[0]} style={{...card,marginTop:10}}><h3>{f[0]}</h3><p>{f[1]}</p></div>))}</section>
      <footer style={{background:'#FFFFFF',color:'#0A0A0A',border:'1px solid #DCE2E9',padding:22,textAlign:'center',fontSize:13}}><div style={{fontWeight:900,fontSize:20}}>KVRAT.ai</div><div>منظومة أعمال مترابطة - نربط الأسواق ونمكّن التجارة.</div><div style={{marginTop:10}}>روابط المنظومة: الرئيسية · المصانع والموردون · العملاء · المنتجات · الخدمات اللوجستية · الأكاديمية · مركز المساعدة<br/>روابط الأكاديمية: المسارات التعليمية · مكتبة المعرفة · الأدلة الإرشادية · الفيديوهات · الأسئلة الشائعة</div><div style={{marginTop:10}}>تحت إشراف وإدارة K.V.R الدولية.<br/>KVRAT.ai — روابط أفضل بين أعمال قطاع التعبئة والتغليف.<br/>© KVRAT.ai. جميع الحقوق محفوظة.</div><div style={{marginTop:8,fontSize:12,color:'#CBD5E1'}}>ملاحظة: المحتوى أعلاه هو النص التحريري المقترح للصفحة، وليس ادعاءً بأن جميع الدورات أو الفيديوهات أو الخدمات متاحة بالفعل. تظهر الدروس المنشورة فقط، مع حالة واضحة للمحتوى قيد الإعداد.</div>
<div style={{marginTop: '14px', fontWeight: '800'}}>تابعنا - اعرف عننا:</div>
<div style={{marginTop: '8px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap'}}>
<a href="https://www.facebook.com/share/1Kps1kjdgD/" target="_blank" style={{background: '#1877F2', color: '#fff', padding: '8px 14px', borderRadius: '20px', textDecoration: 'none', fontWeight: '700'}}>فيسبوك - للمستخدمين</a>
<a href="https://www.facebook.com/share/1Dj1Gh8eYT/" target="_blank" style={{background: '#0A0A0A', color: '#fff', padding: '8px 14px', borderRadius: '20px', textDecoration: 'none', fontWeight: '700'}}>فيسبوك - للموردين والتجار</a>
<a href="https://wa.me/201115665655" target="_blank" style={{background: '#25D366', color: '#fff', padding: '8px 14px', borderRadius: '20px', textDecoration: 'none', fontWeight: '700'}}>واتساب</a>
<a href="https://youtube.com/@mas572?si=2dDUyVX_CO4tL8i-" target="_blank" style={{background: '#FF0000', color: '#fff', padding: '8px 14px', borderRadius: '20px', textDecoration: 'none', fontWeight: '700'}}>يوتيوب</a>
<a href="https://www.linkedin.com/in/ehab-shabaan-063756454" target="_blank" style={{background: '#0A66C2', color: '#fff', padding: '8px 14px', borderRadius: '20px', textDecoration: 'none', fontWeight: '700'}}>لينكدإن</a>
</div>

</footer>
    </main>
  );
}