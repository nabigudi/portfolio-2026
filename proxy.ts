import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const defaultLocale = 'en'
const localePrefix = /^\/(en|es)(\/|$)/

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (localePrefix.test(pathname)) {
    return NextResponse.next()
  }

  const target =
    pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`

  return NextResponse.redirect(new URL(target, request.url))
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|.*\\..*).*)'],
}