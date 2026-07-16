import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name looks too short."),
  phone: z.string().min(7, "Please provide a valid phone number."),
  email: z.string().email("Please provide a valid email."),
  service: z.string().optional(),
  message: z.string().min(10, "A little more detail helps me quote accurately."),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const err of parsed.error.issues) {
        const key = err.path[0]?.toString() ?? "form";
        errors[key] = err.message;
      }
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    // TODO(victor): wire up email delivery once deploy target is chosen
    // (Netlify Forms, Resend, Formspree, etc.). For now: log server-side.
    // eslint-disable-next-line no-console
    console.log("[contact]", parsed.data);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }
}
