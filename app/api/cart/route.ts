import { NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET() {
  try {
    // For now, get sample user's cart - in production, get from session
    const sampleUser = await prisma.user.findFirst({
      where: { email: "sample@example.com" }
    })

    if (!sampleUser) {
      return NextResponse.json({ cartItems: [] })
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: sampleUser.id },
      include: {
        product: {
          include: {
            category: true,
            condition: true,
            location: true,
          }
        }
      }
    })

    // Transform the data
    const transformedCartItems = cartItems.map((item: any) => ({
      id: item.id,
      quantity: item.quantity,
      product: {
        id: item.product.id,
        title: item.product.title,
        price: item.product.price,
        image: item.product.images[0] || '/placeholder.svg',
        condition: item.product.condition.label,
        location: item.product.location.label,
      }
    }))

    const total = transformedCartItems.reduce((sum, item) =>
      sum + (item.product.price * item.quantity), 0
    )

    return NextResponse.json({
      cartItems: transformedCartItems,
      total: total.toFixed(2)
    })
  } catch (error) {
    console.error('Failed to fetch cart:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { productId } = await request.json()

    // For now, use sample user - in production, get from session
    const sampleUser = await prisma.user.findFirst({
      where: { email: "sample@example.com" }
    })

    if (!sampleUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Check if item already in cart
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: sampleUser.id,
          productId: productId
        }
      }
    })

    if (existingItem) {
      // Update quantity
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + 1 },
        include: {
          product: {
            include: {
              category: true,
              condition: true,
              location: true,
            }
          }
        }
      })
      
      const transformedItem = {
        id: updatedItem.id,
        quantity: updatedItem.quantity,
        product: {
          id: updatedItem.product.id,
          title: updatedItem.product.title,
          price: updatedItem.product.price,
          image: updatedItem.product.images[0] || '/placeholder.svg',
          condition: updatedItem.product.condition.label,
          location: updatedItem.product.location.label,
        }
      }
      
      return NextResponse.json(transformedItem)
    } else {
      // Create new cart item
      const newItem = await prisma.cartItem.create({
        data: {
          userId: sampleUser.id,
          productId: productId,
          quantity: 1
        },
        include: {
          product: {
            include: {
              category: true,
              condition: true,
              location: true,
            }
          }
        }
      })
      
      const transformedItem = {
        id: newItem.id,
        quantity: newItem.quantity,
        product: {
          id: newItem.product.id,
          title: newItem.product.title,
          price: newItem.product.price,
          image: newItem.product.images[0] || '/placeholder.svg',
          condition: newItem.product.condition.label,
          location: newItem.product.location.label,
        }
      }
      
      return NextResponse.json(transformedItem, { status: 201 })
    }
  } catch (error) {
    console.error('Failed to add to cart:', error)
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { cartItemId } = await request.json()

    await prisma.cartItem.delete({
      where: { id: cartItemId }
    })

    return NextResponse.json({ message: 'Item removed from cart' })
  } catch (error) {
    console.error('Failed to remove from cart:', error)
    return NextResponse.json(
      { error: 'Failed to remove from cart' },
      { status: 500 }
    )
  }
}
