import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";

/**
 * Website enquiries. Validates again on the server, drops bot submissions
 * (the hidden "website" field), then forwards to the SOFT7 backend's
 * POST /api/contact (name, email, department, message) when
 * SOFT7_BACKEND_URL is configured.
 * TODO (SOFT7 to confirm): the backend URL and who receives enquiries.
 */

const str = (x: unknown) => (typeof x === "string" ? x : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) ?? {};
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (str(body.website)) return NextResponse.json({ ok: true });

  const input: ContactInput = {
    name: str(body.name),
    email: str(body.email),
    company: str(body.company),
    requirement: str(body.requirement),
    message: str(body.message),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const backend = process.env.SOFT7_BACKEND_URL;
  if (backend) {
    try {
      const res = await fetch(new URL("/api/contact", backend), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: input.name.trim(),
          email: input.email.trim(),
          department: input.requirement,
          message: input.company.trim()
            ? `Company: ${input.company.trim()}\n\n${input.message.trim()}`
            : input.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      return NextResponse.json({ error: "Could not deliver the message." }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}
