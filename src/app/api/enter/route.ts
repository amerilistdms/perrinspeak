import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

const accessCookie = "pp_access";
const accessToken = createHash("sha256").update("perrins-peak:Rental").digest("hex");

function safeNext(value: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/enter")) return "/";
  return value;
}

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const next = safeNext(String(form.get("next") ?? "/"));
  const back = new URL("/enter", request.url);
  if (next !== "/") back.searchParams.set("next", next);

  if (password !== "Rental") {
    back.searchParams.set("error", "1");
    return NextResponse.redirect(back, 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(accessCookie, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
