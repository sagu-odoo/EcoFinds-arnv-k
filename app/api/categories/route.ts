import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      select: { 
        id: true, 
        name: true,
        _count: {
          select: { products: true }
        }
      },
      orderBy: { name: "asc" },
    });
    
    // Transform the data to include count as a direct property
    const categoriesWithCount = categories.map(category => ({
      id: category.id,
      name: category.name,
      count: category._count.products
    }));
    
    return NextResponse.json(categoriesWithCount);
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}
