import { submitApplication } from "@/lib/submit-application";

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The application could not be read." }, { status: 400 });
  }

  if (String(input.company_website || "").trim()) {
    return Response.json({ ok: true });
  }

  const values: Record<string, string | string[]> = {};
  for (const [key, value] of Object.entries(input)) {
    if (key === "company_website") continue;
    if (typeof value === "string") values[key] = value;
    else if (Array.isArray(value) && value.every((item) => typeof item === "string")) values[key] = value;
  }

  try {
    const result = await submitApplication(values);
    return Response.json(result, { status: result.ok ? 200 : 422 });
  } catch {
    return Response.json({ ok: false, error: "The application could not be sent. Please try again." }, { status: 502 });
  }
}
