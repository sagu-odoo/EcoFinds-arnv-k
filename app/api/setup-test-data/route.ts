import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    // Generate sample data for testing

    // Create sample user if not exists
    const sampleUser = await prisma.user.upsert({
      where: { id: 'user1' },
      update: {},
      create: {
        id: 'user1',
        email: 'test@example.com',
        password: 'hashedpassword',
        username: 'testuser',
        firstName: 'John',
        lastName: 'Doe',
        bio: 'Test user for demo purposes',
        avatar: null,
      }
    })

    // Create sample categories if not exist
    const electronics = await prisma.category.upsert({
      where: { name: 'Electronics' },
      update: {},
      create: { name: 'Electronics' }
    })

    const fashion = await prisma.category.upsert({
      where: { name: 'Fashion' },
      update: {},
      create: { name: 'Fashion' }
    })

    // Create sample conditions if not exist
    const excellent = await prisma.condition.upsert({
      where: { value: 'excellent' },
      update: {},
      create: { value: 'excellent', label: 'Excellent' }
    })

    const good = await prisma.condition.upsert({
      where: { value: 'good' },
      update: {},
      create: { value: 'good', label: 'Good' }
    })

    // Create sample locations if not exist
    const sf = await prisma.location.upsert({
      where: { value: 'san-francisco' },
      update: {},
      create: { value: 'san-francisco', label: 'San Francisco, CA' }
    })

    const ny = await prisma.location.upsert({
      where: { value: 'new-york' },
      update: {},
      create: { value: 'new-york', label: 'New York, NY' }
    })

    // Create sample products
    const products = [
      {
        title: 'iPhone 12 Pro - 128GB',
        description: 'Excellent condition iPhone 12 Pro with original box and accessories.',
        price: 599.99,
        originalPrice: 999.99,
        images: ['/placeholder.svg'],
        categoryId: electronics.id,
        conditionId: excellent.id,
        locationId: sf.id,
        userId: sampleUser.id,
      },
      {
        title: 'Vintage Leather Jacket',
        description: 'Classic leather jacket in great condition. Size medium.',
        price: 89.99,
        originalPrice: 150.00,
        images: ['/placeholder.svg'],
        categoryId: fashion.id,
        conditionId: good.id,
        locationId: ny.id,
        userId: sampleUser.id,
      },
      {
        title: 'MacBook Air 2020',
        description: 'MacBook Air M1 chip, 8GB RAM, 256GB SSD. Like new condition.',
        price: 749.99,
        originalPrice: 999.99,
        images: ['/placeholder.svg'],
        categoryId: electronics.id,
        conditionId: excellent.id,
        locationId: sf.id,
        userId: sampleUser.id,
      }
    ]

    for (const productData of products) {
      const existingProduct = await prisma.product.findFirst({
        where: {
          title: productData.title,
          userId: sampleUser.id
        }
      })

      if (!existingProduct) {
        await prisma.product.create({
          data: productData
        })
      }
    }

    return NextResponse.json({
      message: 'Sample data created successfully',
      user: sampleUser.id,
      categories: [electronics.name, fashion.name],
      conditions: [excellent.label, good.label],
      locations: [sf.label, ny.label],
      products: products.length
    })
  } catch (error) {
    console.error('Error creating sample data:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
