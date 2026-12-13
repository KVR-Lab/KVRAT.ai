import { NextResponse } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET - للتحقق من Meta / WhatsApp
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");
  if (mode === "subscribe" && token === process.env.KVR_WEBHOOK_SECRET) {
    return new Response(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "verify failed" }, { status: 403 });
}

// POST - استقبال رسائل فيسبوك / انستجرام / واتساب
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  console.log("[KVR-WEBHOOK]", JSON.stringify(body)?.slice(0, 500));
  // هنا كفروتو هيحلل الرسالة: لو صورة + كمية -> تحليل منتج
  // لو مورد -> تسجيل، لو سؤال -> رد
  // التنفيذ الكامل بعد موافقتك، مفيش رد تلقائي دلوقتي
  return NextResponse.json({ status: "received", kfruto: "K.V.R received" });
}
