import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]"])

export function middleware(request: NextRequest) {
  const host = request.nextUrl.hostname
  const isLocal = LOCAL_HOSTS.has(host)
  const forwardedProto = request.headers.get("x-forwarded-proto")

  // Only redirect when a reverse proxy explicitly indicates plain HTTP on a non-local host.
  if (process.env.NODE_ENV === "production" && !isLocal && forwardedProto === "http") {
    const url = request.nextUrl.clone()
    url.protocol = "https:"
    return NextResponse.redirect(url, 308)
  }

  const response = NextResponse.next()

  // Prevent preview deployments from polluting search engine indexes.
  const isPreview =
    process.env.VERCEL_ENV === "preview" ||
    process.env.ALLOW_INDEXING === "false" ||
    (!isLocal && host.endsWith(".vercel.app"))

  if (isPreview) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive")
  }

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
}
