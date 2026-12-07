import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, brand, phone, needs, budget, message } = body ?? {};

    if (!name || typeof name !== "string" || !email || typeof email !== "string") {
      return NextResponse.json(
        { ok: false, error: "Name and email are required." },
        { status: 400 }
      );
    }

    // Structured log ready to wire to Resend / HubSpot / Slack webhook
    console.info("[Digibird Enquiry]", {
      receivedAt: new Date().toISOString(),
      name: name.trim(),
      brand: typeof brand === "string" ? brand.trim() : "",
      email: email.trim(),
      phone: typeof phone === "string" ? phone.trim() : "",
      needs: Array.isArray(needs) ? needs : [],
      budget: typeof budget === "string" ? budget : "",
      message: typeof message === "string" ? message.trim() : "",
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

