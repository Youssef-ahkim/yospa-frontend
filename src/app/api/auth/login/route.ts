import { NextRequest, NextResponse } from "next/server";

function getBackendApiBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");
  return raw.endsWith("/api") ? raw : `${raw}/api`;
}

function extractTokenFromSetCookie(setCookieHeader: string | null): string | null {
  if (!setCookieHeader) return null;
  const match = setCookieHeader.match(/(?:^|,\s*)yospa_session_token=([^;]+)/);
  if (!match?.[1]) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON payload." }, { status: 400 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${getBackendApiBaseUrl()}/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ message: "Authentication service unavailable." }, { status: 502 });
  }

  let data: Record<string, unknown> | null = null;
  try {
    data = (await upstream.json()) as Record<string, unknown>;
  } catch {
    data = { message: "Unexpected response from authentication service." };
  }

  if (!upstream.ok) {
    const errorResponse = NextResponse.json(data, { status: upstream.status });
    const retryAfter = upstream.headers.get("retry-after");
    if (retryAfter) {
      errorResponse.headers.set("Retry-After", retryAfter);
    }
    return errorResponse;
  }

  const token =
    (typeof data?.token === "string" && data.token) ||
    extractTokenFromSetCookie(upstream.headers.get("set-cookie"));

  const response = NextResponse.json(
    {
      message: data?.message,
      user: data?.user,
      ...(token ? { token } : {}),
    },
    { status: upstream.status }
  );

  if (token) {
    response.cookies.set("yospa_session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return response;
}
