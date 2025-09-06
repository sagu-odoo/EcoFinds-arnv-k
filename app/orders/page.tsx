"use client"

import { Header } from "@/components/header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Package, Truck, CheckCircle, Clock, MessageCircle, Star } from "lucide-react"
import Image from "next/image"

export default function OrdersPage() {
  const orders = [
    {
      id: "ECO-ABC123",
      date: "2024-01-15",
      status: "delivered",
      total: 89.99,
      items: [
        {
          id: "1",
          title: "Vintage Leather Jacket",
          price: 45.0,
          image: "/placeholder.svg?height=80&width=80",
          seller: "Mike Chen",
          quantity: 1,
        },
        {
          id: "2",
          title: "Retro Sunglasses",
          price: 25.0,
          image: "/placeholder.svg?height=80&width=80",
          seller: "Sarah Wilson",
          quantity: 1,
        },
      ],
      tracking: "1Z999AA1234567890",
      deliveryDate: "2024-01-18",
    },
    {
      id: "ECO-DEF456",
      date: "2024-01-20",
      status: "shipped",
      total: 156.5,
      items: [
        {
          id: "3",
          title: "Designer Handbag",
          price: 125.0,
          image: "/placeholder.svg?height=80&width=80",
          seller: "Emma Davis",
          quantity: 1,
        },
      ],
      tracking: "1Z999AA1234567891",
      estimatedDelivery: "2024-01-25",
    },
    {
      id: "ECO-GHI789",
      date: "2024-01-22",
      status: "processing",
      total: 67.25,
      items: [
        {
          id: "4",
          title: "Vintage Camera",
          price: 55.0,
          image: "/placeholder.svg?height=80&width=80",
          seller: "Alex Johnson",
          quantity: 1,
        },
      ],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "shipped":
        return <Truck className="h-4 w-4 text-blue-600" />
      case "processing":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <Package className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DashboardNav />
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
              <p className="text-muted-foreground">Track your purchases and order history</p>
            </div>

            <div className="space-y-6">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Placed on {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(order.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            <span className="capitalize">{order.status}</span>
                          </div>
                        </Badge>
                        <div className="text-right">
                          <div className="font-semibold">${order.total.toFixed(2)}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.items.length} item{order.items.length > 1 ? "s" : ""}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Order Items */}
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={item.id}>
                          <div className="flex gap-4">
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                              <Image
                                src={item.image || "/placeholder.svg"}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium">{item.title}</h4>
                              <p className="text-sm text-muted-foreground">by {item.seller}</p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-sm text-muted-foreground">Qty: {item.quantity}</span>
                                <span className="font-medium">${item.price.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                          {index < order.items.length - 1 && <Separator className="mt-3" />}
                        </div>
                      ))}
                    </div>

                    {/* Order Status Details */}
                    {order.status === "delivered" && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-green-800">
                              Delivered on {new Date(order.deliveryDate!).toLocaleDateString()}
                            </p>
                            <p className="text-sm text-green-700">Tracking: {order.tracking}</p>
                          </div>
                          <Button size="sm" variant="outline">
                            <Star className="h-4 w-4 mr-2" />
                            Leave Review
                          </Button>
                        </div>
                      </div>
                    )}

                    {order.status === "shipped" && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-blue-800">
                              Estimated delivery: {new Date(order.estimatedDelivery!).toLocaleDateString()}
                            </p>
                            <p className="text-sm text-blue-700">Tracking: {order.tracking}</p>
                          </div>
                          <Button size="sm" variant="outline">
                            Track Package
                          </Button>
                        </div>
                      </div>
                    )}

                    {order.status === "processing" && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="font-medium text-yellow-800">Order is being prepared for shipment</p>
                        <p className="text-sm text-yellow-700">You'll receive tracking information once shipped</p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      <Button variant="outline" size="sm">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contact Seller
                      </Button>
                      {order.status === "delivered" && (
                        <Button variant="outline" size="sm">
                          Buy Again
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
