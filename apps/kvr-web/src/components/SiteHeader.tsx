export default function SiteHeader(){
  return (
  <header style={{background:'#fff',borderBottom:'1px solid #DCE2E9',position:'sticky',top:0,zIndex:50}}>
    <div style={{maxWidth:1200,margin:'auto',padding:'12px 16px',display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}>
      <a href="/" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:900,fontSize:22,whiteSpace:'nowrap'}}>KVRAT<span style={{color:'#FF6B00'}}>.ai</span><small style={{display:'block',fontSize:11,fontWeight:600,color:'#60656F'}}>منظومة أعمال مترابطة</small></a>
      <a href="/academy" style={{background:'#0A0A0A',color:'#fff',textDecoration:'none',padding:'10px 16px',borderRadius:20,fontWeight:800,fontSize:14,whiteSpace:'nowrap'}}>ادخل الأكاديمية ←</a>
    </div>
    <div style={{maxWidth:1200,margin:'auto',padding:'0 16px 12px',display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap'}}>
      <a href="/" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700,fontSize:14}}>الرئيسية</a>
      <a href="/academy" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700,fontSize:14}}>الأكاديمية</a>
      <a href="/suppliers" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700,fontSize:14}}>الموردين</a>
      <a href="/videos" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700,fontSize:14}}>الفيديوهات</a>
      <a href="/about" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700,fontSize:14}}>عن KVRAT</a>
      <a href="/contact" style={{textDecoration:'none',color:'#0A0A0A',fontWeight:700,fontSize:14}}>تواصل</a>
      <a href="/academy/register" style={{background:'#FF6B00',color:'#fff',textDecoration:'none',padding:'8px 14px',borderRadius:20,fontWeight:800,fontSize:14,whiteSpace:'nowrap'}}>انضم كمورد ←</a>
    </div>
  </header>
  )
}
