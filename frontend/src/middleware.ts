import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { i18n } from "./i18n-config";

function getLocale(request: NextRequest): string {
  // Kullanıcının tarayıcı dillerini alıyoruz
  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) return i18n.defaultLocale;

  // Desteklediğimiz dillerden biri tarayıcıda var mı kontrol ediyoruz
  const detectedLocale = i18n.locales.find((locale) =>
    acceptLanguage.toLowerCase().includes(locale),
  );

  return detectedLocale || i18n.defaultLocale;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Eğer URL zaten desteklenen bir dil kodu içeriyorsa (/tr, /no, /en) hiçbir şey yapma
  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  );

  // Statik dosyaları (resimler, svgler vs.) yönlendirmenin dışında tutuyoruz
  const isStaticFile = pathname.includes(".") || pathname.startsWith("/_next");

  if (pathnameIsMissingLocale && !isStaticFile) {
    const locale = getLocale(request);

    // Kullanıcıyı algılanan dile yönlendir (Örn: / -> /no veya / -> /tr)
    return NextResponse.redirect(
      new URL(`/${locale}${pathname}${request.nextUrl.search}`, request.url),
    );
  }
}

export const config = {
  // Hangi sayfalarda bu kontrolün çalışacağını belirliyoruz
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
