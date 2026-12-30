import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { nextUrl } = request;

  if (nextUrl.searchParams.get("lang") === "en") {
    const cleanUrl = nextUrl.clone();
    cleanUrl.searchParams.delete("lang");
    return NextResponse.redirect(cleanUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|txt|xml|html)$).*)",
  ],
};
