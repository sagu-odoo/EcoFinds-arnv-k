import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // For now, use sample user - in production, get from session
    const sampleUserId = 'user1'

    const products = await prisma.product.findMany({
      where: {
        userId: sampleUserId,
      },
      include: {
        category: true,
        condition: true,
        location: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    const formattedProducts = products.map(product => ({
      id: product.id,
      title: product.title,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      condition: product.condition.label,
      category: product.category.name,
      location: product.location.label,
      images: product.images,
      status: product.status,
      views: product.views,
      favorites: product.favorites,
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    }))

    return NextResponse.json({ products: formattedProducts })
  } catch (error) {
    console.error('Error fetching user products:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    // For now, use sample user - in production, get from session
    const sampleUserId = 'user1'

    const body = await request.json()
    const {
      productId,
      title,
      description,
      price,
      originalPrice,
      categoryId,
      conditionId,
      locationId,
      images
    } = body

    // Verify product belongs to user
    const existingProduct = await prisma.product.findFirst({
      where: {
        id: productId,
        userId: sampleUserId,
      }
    })

    if (!existingProduct) {
      return NextResponse.json({ error: 'Product not found or unauthorized' }, { status: 404 })
    }

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        title,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        categoryId,
        conditionId,
        locationId,
        images,
        updatedAt: new Date(),
      },
      include: {
        category: true,
        condition: true,
        location: true,
      }
    })

    const formattedProduct = {
      id: updatedProduct.id,
      title: updatedProduct.title,
      description: updatedProduct.description,
      price: updatedProduct.price,
      originalPrice: updatedProduct.originalPrice,
      condition: updatedProduct.condition.label,
      category: updatedProduct.category.name,
      location: updatedProduct.location.label,
      images: updatedProduct.images,
      status: updatedProduct.status,
      views: updatedProduct.views,
      favorites: updatedProduct.favorites,
      createdAt: updatedProduct.createdAt.toISOString(),
      updatedAt: updatedProduct.updatedAt.toISOString(),
    }

    return NextResponse.json(formattedProduct)
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // For now, use sample user - in production, get from session
    const sampleUserId = 'user1'

    const { searchParams } = new URL(request.url)
    const productId = searchParams.get('productId')

    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 })
    }

    // Verify product belongs to user
    const existingProduct = await prisma.product.findFirst({
      where: {
        id: productId,
        userId: sampleUserId,
      }
    })

    if (!existingProduct) {
      return NextResponse.json({ error: 'Product not found or unauthorized' }, { status: 404 })
    }

    // Check if product is in any carts or orders
    const cartItems = await prisma.cartItem.findMany({
      where: { productId }
    })

    if (cartItems.length > 0) {
      return NextResponse.json({
        error: 'Cannot delete product that is in user carts'
      }, { status: 400 })
    }

    await prisma.product.delete({
      where: { id: productId }
    })

    return NextResponse.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
