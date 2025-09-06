import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // For now, use sample user - in production, get from session
    const sampleUserId = 'user1'

    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get('orderId')

    if (orderId) {
      // Get specific order
      const order = await prisma.order.findFirst({
        where: {
          id: orderId,
          userId: sampleUserId,
        },
        include: {
          orderItems: {
            include: {
              product: {
                include: {
                  category: true,
                  condition: true,
                  location: true,
                }
              }
            }
          }
        }
      })

      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 })
      }

      return NextResponse.json(order)
    } else {
      // Get all user orders
      const orders = await prisma.order.findMany({
        where: {
          userId: sampleUserId,
        },
        include: {
          orderItems: {
            include: {
              product: {
                include: {
                  category: true,
                  condition: true,
                  location: true,
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      })

      return NextResponse.json({ orders })
    }
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // For now, use sample user - in production, get from session
    const sampleUserId = 'user1'

    // Get user's cart items
    const cartItems = await prisma.cartItem.findMany({
      where: {
        userId: sampleUserId
      },
      include: {
        product: true
      }
    })

    if (cartItems.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

    // Create order with items
    const order = await prisma.order.create({
      data: {
        userId: sampleUserId,
        total,
        status: 'confirmed',
        orderItems: {
          create: cartItems.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price
          }))
        }
      },
      include: {
        orderItems: {
          include: {
            product: true
          }
        }
      }
    })

    // Update product status to sold
    await prisma.product.updateMany({
      where: {
        id: {
          in: cartItems.map(item => item.productId)
        }
      },
      data: {
        status: 'sold'
      }
    })

    // Clear user's cart
    await prisma.cartItem.deleteMany({
      where: {
        userId: sampleUserId
      }
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
