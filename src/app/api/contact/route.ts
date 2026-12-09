import { NextResponse } from "next/server";
import { verifyContactChallenge } from "@/lib/captcha";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      brand,
      phone,
      needs,
      budget,
      message,
      website,
      captchaToken,
      captchaAnswer,
      turnstileToken,
    } = body ?? {};

    // Silent honeypot tripwire for scripted bots
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Verification rejected." },
        { status: 403 }
      );
    }

    if (!name || typeof name !== "string" || !email || typeof email !== "string") {
      return NextResponse.json(
        { ok: false, error: "Name and email are required." },
        { status: 400 }
      );
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
    if (turnstileSecret) {
      if (typeof turnstileToken !== "string" || !turnstileToken) {
        return NextResponse.json(
          { ok: false, error: "Please complete the Turnstile security check." },
          { status: 403 }
        );
      }

      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            secret: turnstileSecret,
            response: turnstileToken,
          }),
        }
      );
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData?.success) {
        return NextResponse.json(
          { ok: false, error: "Security verification failed. Please retry." },
          { status: 403 }
        );
      }
    } else {
      const check = verifyContactChallenge(captchaToken, captchaAnswer);
      if (!check.ok) {
        return NextResponse.json(
          { ok: false, error: check.reason ?? "Please complete verification." },
          { status: 403 }
        );
      }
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
