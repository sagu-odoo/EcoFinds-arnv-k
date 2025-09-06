import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const locations = await prisma.location.findMany({
      select: { id: true, value: true, label: true },
      orderBy: { label: "asc" },
    });
    return NextResponse.json({ locations });
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch locations" }, { status: 500 });
  }
}
