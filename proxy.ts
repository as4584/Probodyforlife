import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/_next", "/api", "/images", "/favicon.ico"];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip public paths
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Already on a lang route
  if (pathname.startsWith("/en") || pathname.startsWith("/es")) {
    return NextResponse.next();
  }

  // Detect language
  const acceptLang = req.headers.get("accept-language") ?? "";
  const lang = acceptLang.toLowerCase().includes("es") ? "es" : "en";

  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|images|favicon.ico).*)"],
};
