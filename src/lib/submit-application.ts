import https from "node:https";

const FORM_ID = 7009520;
const FORM_URL = "https://form.123formbuilder.com/7009520/perrins-peak-application";

type FieldKind = "text" | "phone" | "email" | "date" | "single" | "multi" | "signature";

type Field = {
  id: number;
  hash: string;
  typeId: number;
  kind: FieldKind;
  choices?: string[];
};

const fields: Record<string, Field> = {
  propertyAddress: { id: 122284857, hash: "0000000d", typeId: 23, kind: "text" },
  moveInDate: { id: 122284859, hash: "0000000f", typeId: 37, kind: "date" },
  proposedRent: { id: 122284861, hash: "00000011", typeId: 23, kind: "text" },
  fullName: { id: 122284865, hash: "00000017", typeId: 23, kind: "text" },
  phone: { id: 122285141, hash: "00000019", typeId: 16, kind: "phone" },
  email: { id: 122285148, hash: "0000001b", typeId: 5, kind: "email" },
  currentAddress: { id: 122285149, hash: "0000001d", typeId: 23, kind: "text" },
  currentCity: { id: 122285166, hash: "0000001f", typeId: 23, kind: "text" },
  timeAtAddress: { id: 122285198, hash: "00000021", typeId: 23, kind: "text" },
  contactMethod: { id: 122285199, hash: "00000023", typeId: 18, kind: "single", choices: ["Email", "Phone", "Text"] },
  occupantCount: { id: 122285232, hash: "00000027", typeId: 23, kind: "text" },
  occupant1: { id: 122285243, hash: "0000002b", typeId: 23, kind: "text" },
  occupant2: { id: 122285244, hash: "0000002d", typeId: 23, kind: "text" },
  occupant3: { id: 122285245, hash: "0000002f", typeId: 23, kind: "text" },
  otherAdult: { id: 122285246, hash: "00000031", typeId: 18, kind: "single", choices: ["Yes", "No"] },
  incomeSources: {
    id: 122285251,
    hash: "00000035",
    typeId: 2,
    kind: "multi",
    choices: ["Employment", "Self employment", "Benefits", "Retirement", "Other lawful income"],
  },
  incomeSource: { id: 122285269, hash: "00000037", typeId: 23, kind: "text" },
  occupation: { id: 122285279, hash: "00000039", typeId: 23, kind: "text" },
  monthlyIncome: { id: 122285341, hash: "0000003b", typeId: 23, kind: "text" },
  additionalIncome: { id: 122285344, hash: "0000003d", typeId: 23, kind: "text" },
  incomeVerification: { id: 122285350, hash: "0000003f", typeId: 23, kind: "text" },
  landlord: { id: 122285357, hash: "00000045", typeId: 23, kind: "text" },
  landlordContact: { id: 122285358, hash: "00000047", typeId: 23, kind: "text" },
  currentRent: { id: 122285359, hash: "00000049", typeId: 23, kind: "text" },
  reasonForMoving: { id: 122285360, hash: "0000004b", typeId: 23, kind: "text" },
  previousAddress: { id: 122285361, hash: "0000004d", typeId: 23, kind: "text" },
  previousLandlord: { id: 122285363, hash: "0000004f", typeId: 23, kind: "text" },
  pets: { id: 122285365, hash: "00000053", typeId: 18, kind: "single", choices: ["Yes", "No"] },
  petDetails: { id: 122285367, hash: "00000056", typeId: 23, kind: "text" },
  vehicleCount: { id: 122285388, hash: "0000005d", typeId: 23, kind: "text" },
  parkingNotes: { id: 122285389, hash: "0000005f", typeId: 23, kind: "text" },
  referenceName: { id: 122285400, hash: "00000063", typeId: 23, kind: "text" },
  referenceContact: { id: 122285401, hash: "00000066", typeId: 23, kind: "text" },
  consent: { id: 122285404, hash: "0000006c", typeId: 2, kind: "multi", choices: ["Acknowledge"] },
  signature: { id: 122285405, hash: "0000006e", typeId: 19, kind: "signature" },
  signedOn: { id: 122285406, hash: "00000070", typeId: 37, kind: "date" },
};

type ApplicationInput = Record<string, string | string[] | undefined>;

function textValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] || "" : value || "";
}

function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length === 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return raw.trim();
}

function formatDate(raw: string) {
  return raw.trim();
}

function fieldValue(field: Field, raw: string | string[]) {
  if (field.kind === "phone") return { value: formatPhone(textValue(raw)) };
  if (field.kind === "date") return { value: formatDate(textValue(raw)) };
  if (field.kind === "single") {
    const selected = textValue(raw);
    const index = field.choices?.indexOf(selected) ?? -1;
    if (index < 0) return null;
    return { index, value: selected };
  }
  if (field.kind === "multi") {
    const selected = (Array.isArray(raw) ? raw : raw ? [raw] : [])
      .map((item) => (item === "yes" ? "Acknowledge" : item))
      .filter((item) => field.choices?.includes(item));
    if (!selected.length) return null;
    return { values: selected };
  }
  if (field.kind === "signature") {
    const points = signaturePoints(raw);
    if (!points) return null;
    return { value: points };
  }
  const value = textValue(raw).trim();
  if (!value) return null;
  return { value };
}

function signaturePoints(raw: string | string[]) {
  try {
    const points = JSON.parse(textValue(raw)) as unknown;
    if (!Array.isArray(points) || points.some((point) => typeof point !== "number")) return null;
    if (points.filter((point) => point !== -1).length < 20) return null;
    return points;
  } catch {
    return null;
  }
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

export async function submitApplication(input: ApplicationInput) {
  if (!textValue(input.consent).trim()) return { ok: false as const, error: "Acknowledgment is required." };
  if (!signaturePoints(input.signature || "")) return { ok: false as const, error: "A signature is required." };
  if (!textValue(input.signedOn).trim()) return { ok: false as const, error: "The signature date is required." };

  const page = await request(FORM_URL, {
    method: "GET",
    headers: { "User-Agent": "curl/8.13.0", Accept: "*/*" },
  });
  const session = page.body.match(/withSessionId\(\s*"([^"]+)"/)?.[1];
  if (!session) throw new Error("123 Form Builder session missing");

  const submission = Object.entries(fields).flatMap(([name, field]) => {
    const raw = input[name];
    if (raw == null || raw === "") return [];
    const value = fieldValue(field, raw);
    if (!value) return [];
    return [{ id: field.id, value, hash: field.hash, typeId: field.typeId, visible: true, path: "" }];
  });

  const payload = JSON.stringify({
    action: 0,
    formId: FORM_ID,
    location: "https://www.perrinspeakproperties.com/apply",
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
    throw new Error("123 Form Builder did not accept the application");
  }
  if (posted.status !== 200 || result.ok !== true) {
    const message = Object.values(result.errors || {}).flat()[0]?.message;
    return { ok: false as const, error: message || "123 Form Builder did not accept the application" };
  }
  return { ok: true as const };
}
