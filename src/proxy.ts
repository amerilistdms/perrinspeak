import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const accessCookie = "pp_access";
const accessToken = "3981433a089464b46630faffa4a76442459c74104e6056f86224eba08b4bb96c";

const previewBot =
  /facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|WhatsApp|TelegramBot|Discordbot|Pinterest|Iframely|redditbot/i;

export function proxy(request: NextRequest) {
  const agent = request.headers.get("user-agent") ?? "";
  if (previewBot.test(agent)) return NextResponse.next();
  if (request.cookies.get(accessCookie)?.value === accessToken) return NextResponse.next();

  const url = request.nextUrl.clone();
  const next = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  url.pathname = "/enter";
  url.search = "";
  if (next !== "/") url.searchParams.set("next", next);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!enter|api/enter|_next/static|_next/image|images|.*\\..*).*)"],
};
