import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Redirect all www.* requests (via Host or X-Forwarded-Host) to non-www with HTTP 301. */
export function middleware(request: NextRequest) {
  const rawHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    request.nextUrl.host
  )
    .split(",")[0]
    .trim();

  if (rawHost.toLowerCase().startsWith("www.")) {
    const nonWwwHost = rawHost.slice(4);
    const rawProto = request.headers.get("x-forwarded-proto");
    const proto = rawProto
      ? rawProto.split(",")[0].trim()
      : request.nextUrl.protocol.replace(":", "") || "https";

    const targetProto =
      nonWwwHost.toLowerCase() === "thecoworks.com" ? "https" : proto;

    const targetUrl = `${targetProto}://${nonWwwHost}${request.nextUrl.pathname}${request.nextUrl.search}`;
    return NextResponse.redirect(targetUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
