import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      service: "kisisel-portfoy",
      version: process.env.npm_package_version || "1.0.0",
    },
    { status: 200 }
  );
}
