"use client";
import { useEffect, useState } from "react";
export default function DashboardPage() {
  const [suppliers, setSuppliers] = useState<Array<{ name?: string; company?: string; phone?: string; email?: string; city?: string; status?: string }>>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/suppliers").then(r => r.json()).then(d => {
      setSuppliers(d.suppliers || d.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);
  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "auto" }}>
      <h1>داشبورد كفروتو - K.V.R</h1>
      <p>متابعة كل مورد: سجل / اتراجع / اتفعل / طلب</p>
      <div style={{ display: "flex", gap: 12, margin: "16px 0" }}>
        <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 12 }}>اجمالي الموردين: {suppliers.length}</div>
        <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 12 }}>الحالة: {loading ? "جاري التحميل..." : "محدث"}</div>
      </div>
      {suppliers.length === 0 && <p>لسه مفيش موردين ظاهرين. اتأكد ان api/suppliers بيرجع داتا.</p>}
      {suppliers.map((s, i) => (
        <div key={i} style={{ border: "1px solid #eee", padding: 16, borderRadius: 12, marginBottom: 10 }}>
          <b>{s.name || s.company || "مورد " + (i+1)}</b><br />
          <span>{s.phone || s.email || s.city || ""}</span><br />
          <span>الحالة: {s.status || "سجل"}</span>
        </div>
      ))}
    </main>
  );
}
