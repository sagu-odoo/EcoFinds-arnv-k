import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    const category = searchParams.get('category')
    const condition = searchParams.get('condition')
    const location = searchParams.get('location')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const sortBy = searchParams.get('sortBy') || 'newest'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    // Build where clause for filtering
    const where: any = {
      status: 'active', // Only show active products
    }

    // Text search across title and description
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ]
    }

    // Filter by category
    if (category) {
      where.categoryId = category
    }

    // Filter by condition
    if (condition) {
      where.conditionId = condition
    }

    // Filter by location
    if (location) {
      where.locationId = location
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) {
        where.price.gte = parseFloat(minPrice)
      }
      if (maxPrice) {
        where.price.lte = parseFloat(maxPrice)
      }
    }

    // Build orderBy clause for sorting
    let orderBy: any = {}
    switch (sortBy) {
      case 'price-low':
        orderBy = { price: 'asc' }
        break
      case 'price-high':
        orderBy = { price: 'desc' }
        break
      case 'newest':
        orderBy = { createdAt: 'desc' }
        break
      case 'oldest':
        orderBy = { createdAt: 'asc' }
        break
      case 'alphabetical':
        orderBy = { title: 'asc' }
        break
      default:
        orderBy = { createdAt: 'desc' }
    }

    // Get total count for pagination
    const totalCount = await prisma.product.count({ where })

    // Get products with pagination
    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        condition: true,
        location: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
            username: true,
          }
        }
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    })

    // Transform the data
    const transformedProducts = products.map(product => ({
      id: product.id,
      title: product.title,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0] || '/placeholder.svg',
      condition: product.condition.label,
      category: product.category.name,
      location: product.location.name,
      seller: `${product.user.firstName} ${product.user.lastName}`,
      sellerUsername: product.user.username,
      createdAt: product.createdAt,
      status: product.status,
    }))

    const totalPages = Math.ceil(totalCount / limit)

    return NextResponse.json({
      products: transformedProducts,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
      filters: {
        query,
        category,
        condition,
        location,
        minPrice,
        maxPrice,
        sortBy,
      }
    })
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json({ error: 'Failed to search products' }, { status: 500 })
  }
}
