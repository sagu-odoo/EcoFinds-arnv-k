import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const conditions = await prisma.condition.findMany({
      select: { id: true, value: true, label: true },
      orderBy: { label: "asc" },
    });
    return NextResponse.json({ conditions });
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch conditions" }, { status: 500 });
  }
}
