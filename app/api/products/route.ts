import { NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        user: {
          select: {
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        category: true,
        condition: true,
        location: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Transform the data to match the expected format
    const transformedProducts = products.map((product: any) => ({
      id: product.id,
      title: product.title,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      condition: product.condition.label,
      image: product.images[0] || '', // Use first image as main image
      images: product.images,
      seller: `${product.user.firstName} ${product.user.lastName.charAt(0)}.`,
      location: product.location.label,
      views: product.views,
      favorites: product.favorites,
      status: product.status,
      createdAt: product.createdAt,
    }))

    return NextResponse.json({ products: transformedProducts })
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, price, originalPrice, condition, category, location, images } = body

    // For now, use the sample user - in a real app, get from session
    const sampleUser = await prisma.user.findFirst({
      where: { email: "sample@example.com" }
    })

    if (!sampleUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Find the category, condition, and location by their values
    const [categoryRecord, conditionRecord, locationRecord] = await Promise.all([
      prisma.category.findUnique({ where: { name: category } }),
      prisma.condition.findUnique({ where: { value: condition } }),
      prisma.location.findUnique({ where: { value: location } })
    ])

    if (!categoryRecord || !conditionRecord || !locationRecord) {
      return NextResponse.json(
        { error: 'Invalid category, condition, or location' },
        { status: 400 }
      )
    }

    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        images: images || [],
        userId: sampleUser.id,
        categoryId: categoryRecord.id,
        conditionId: conditionRecord.id,
        locationId: locationRecord.id,
      },
      include: {
        user: {
          select: {
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        category: true,
        condition: true,
        location: true,
      },
    })

    // Transform the response
    const transformedProduct = {
      id: product.id,
      title: product.title,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      condition: product.condition.label,
      image: product.images[0] || '',
      images: product.images,
      seller: `${product.user.firstName} ${product.user.lastName.charAt(0)}.`,
      location: product.location.label,
      views: product.views,
      favorites: product.favorites,
      status: product.status,
      createdAt: product.createdAt,
    }

    return NextResponse.json({ product: transformedProduct }, { status: 201 })
  } catch (error) {
    console.error('Failed to create product:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
