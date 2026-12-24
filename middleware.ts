import { NextResponse, type NextRequest } from "next/server";

const requests = new Map<string, number[]>();
const windowMs = 15 * 60 * 1000;
let lastCleanup = 0;

export function middleware(request: NextRequest) {
  if (request.method !== "POST") return NextResponse.next();

  // The hosting proxy should set x-forwarded-for to the client address.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  if (now - lastCleanup >= windowMs) {
    for (const [key, times] of requests) {
      if (times[times.length - 1] <= now - windowMs) requests.delete(key);
    }
    lastCleanup = now;
  }
  const recent = (requests.get(ip) ?? []).filter((time) => time > now - windowMs);
  if (recent.length >= 5) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  recent.push(now);
  requests.set(ip, recent);
  return NextResponse.next();
}

export const config = { matcher: "/api/contact" };
