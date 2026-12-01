import https from "node:https";

const FORM_ID = 7010214;
const FORM_URL = "https://form.123formbuilder.com/7010214/perrins-peak-contact";

const reasons = ["Available Rental", "Leasing question", "Current resident", "Maintenance request", "Other"];

const fields = {
  name: { id: 122285626, hash: "00000007", typeId: 23 },
  email: { id: 122285627, hash: "00000009", typeId: 5 },
  phone: { id: 122285628, hash: "0000000b", typeId: 16 },
  property: { id: 122285629, hash: "0000000d", typeId: 23 },
  reason: { id: 122285630, hash: "0000000f", typeId: 4 },
  message: { id: 122285662, hash: "00000011", typeId: 24 },
};

type ContactInput = Record<string, string | undefined>;

function text(value: string | undefined) {
  return (value || "").trim();
}

function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length === 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return raw.trim();
}

function reasonValue(raw: string) {
  const normalized = raw === "Available rental" ? "Available Rental" : raw;
  const index = reasons.indexOf(normalized);
  if (index < 0) return null;
  return { index, value: normalized };
}

function request(url: string, options: https.RequestOptions, body?: string) {
  return new Promise<{ status: number; body: string }>((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve({ status: res.statusCode || 0, body: Buffer.concat(chunks).toString("utf8") }));
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

export async function submitContact(input: ContactInput) {
  const name = text(input.name);
  const email = text(input.email);
  const message = text(input.message);
  if (!name) return { ok: false as const, error: "Full name is required." };
  if (!email) return { ok: false as const, error: "Email address is required." };
  if (!message) return { ok: false as const, error: "A message is required." };

  const page = await request(FORM_URL, {
    method: "GET",
    headers: { "User-Agent": "curl/8.13.0", Accept: "*/*" },
  });
  const session = page.body.match(/withSessionId\(\s*"([^"]+)"/)?.[1];
  if (!session) throw new Error("123 Form Builder session missing");

  const submission = [
    { ...fields.name, value: { value: name }, visible: true, path: "" },
    { ...fields.email, value: { value: email }, visible: true, path: "" },
    { ...fields.message, value: { value: message }, visible: true, path: "" },
  ];
  const phone = text(input.phone);
  if (phone) submission.push({ ...fields.phone, value: { value: formatPhone(phone) }, visible: true, path: "" });
  const property = text(input.property);
  if (property) submission.push({ ...fields.property, value: { value: property }, visible: true, path: "" });
  const reason = reasonValue(text(input.reason));
  if (reason) submission.push({ ...fields.reason, value: reason, visible: true, path: "" });

  const payload = JSON.stringify({
    action: 0,
    formId: FORM_ID,
    location: "https://www.perrinspeakproperties.com/contact",
    referrer: "",
    partial: false,
    sessionId: session,
    submission,
    sessionKey: "",
    currentPage: 0,
    targetPage: null,
    totalPages: 1,
    language: "en",
  });

  const posted = await request(
    `${FORM_URL}?PHPSESSID=${encodeURIComponent(session)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(payload),
        "User-Agent": "curl/8.13.0",
        Accept: "*/*",
        "X-PHPSESSID": session,
        Cookie: `PHPSESSID-US=${session}`,
        Origin: "https://form.123formbuilder.com",
        Referer: FORM_URL,
      },
    },
    payload,
  );

  let result: { ok?: boolean; errors?: Record<string, { message?: string }[]> } = {};
  try {
    result = JSON.parse(posted.body);
  } catch {
    throw new Error("123 Form Builder did not accept the message");
  }
  if (posted.status !== 200 || result.ok !== true) {
    const error = Object.values(result.errors || {}).flat()[0]?.message;
    return { ok: false as const, error: error || "123 Form Builder did not accept the message" };
  }
  return { ok: true as const };
}
