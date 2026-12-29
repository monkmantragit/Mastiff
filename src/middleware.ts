import { NextResponse, type NextRequest } from 'next/server'
import { EXACT_BLOG_REDIRECTS } from '@/lib/legacy-redirects'

/** Case-sensitive redirects for renamed blog posts (see legacy-redirects.ts for why). */
export function middleware(request: NextRequest) {
  const destination = EXACT_BLOG_REDIRECTS.get(request.nextUrl.pathname)
  if (!destination) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = destination
  return NextResponse.redirect(url, 308)
}

export const config = {
  matcher: '/blog/:slug',
}
