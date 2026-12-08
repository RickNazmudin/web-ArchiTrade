import { NextResponse } from "next/server";
import { z } from "zod";
import {
  checkRateLimit,
  getClientIP,
  createRateLimitKey,
} from "@/lib/rateLimit";

const contactSchema = z.object({
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(5).max(2000),
});

export async function POST(req: Request) {
  try {
    const clientIP = getClientIP(req);
    const rateLimitKey = createRateLimitKey(clientIP, "/api/contact");
    const rateLimitResult = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);

    if (!rateLimitResult.isAllowed) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Silakan coba beberapa menit lagi." },
        {
          status: 429,
          headers: {
            "Retry-After": (rateLimitResult.retryAfter || 900).toString(),
          },
        },
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Format email atau pesan tidak valid" },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pesan Anda telah diterima. Kami akan segera menghubungi Anda.",
    });
  } catch (error) {
    console.error("[API] Contact form error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
