import { submitContact } from "@/lib/submit-contact";

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The message could not be read." }, { status: 400 });
  }

  if (String(input.company_website || "").trim()) {
    return Response.json({ ok: true });
  }

  const values: Record<string, string> = {};
  for (const key of ["name", "email", "phone", "property", "reason", "message"]) {
    const value = input[key];
    if (typeof value === "string") values[key] = value;
  }

  try {
    const result = await submitContact(values);
    return Response.json(result, { status: result.ok ? 200 : 422 });
  } catch {
    return Response.json({ ok: false, error: "The message could not be sent. Please try again." }, { status: 502 });
  }
}
