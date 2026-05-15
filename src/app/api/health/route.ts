import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    version: process.env.npm_package_version ?? "1.0.0",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV ?? "development",
    app: "人工智能辅助办公平台",
    uptime: process.uptime ? Math.floor(process.uptime()) : "N/A",
  });
}
