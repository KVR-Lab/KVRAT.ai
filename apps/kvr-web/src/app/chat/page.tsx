"use client";
import { useState } from "react";
export default function ChatPage() {
  const [msg, setMsg] = useState("");
  const [msgs, setMsgs] = useState([{ from: "kfruto", text: "اهلا! انا كفروتو = K.V.R. صور منتجك + اكتب الكمية، وانا هحلل: الابعاد + الخامة المقترحة + المورد المقترح." }]);
  function send(text: string) {
    if (text.trim().length === 0) return;
    setMsgs((m) => [...m, { from: "you", text }, { from: "kfruto", text: "وصلني امرك: " + text + " - جاري التوزيع على الوكلاء. هعرض عليك النتيجة للموافقة قبل التنفيذ." }]);
    setMsg("");
  }
  return (
    <main style={{ padding: 24, maxWidth: 800, margin: "auto" }}>
      <h1>كفروتو - K.V.R - شاشة الاوامر</h1>
      <p>انت تدي امر واحد، وانا اوزعه على الوكلاء</p>
      <div>
        {msgs.map((m, i) => (<div key={i}><b>{m.from}:</b> {m.text}</div>))}
      </div>
      <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="اكتب امرك" />
      <button onClick={() => send(msg)}>ابعت</button>
    </main>
  );
}
