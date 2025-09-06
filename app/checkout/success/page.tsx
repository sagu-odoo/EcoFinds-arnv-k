"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Package, Truck, Heart } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Order {
  id: string;
  total: number;
  status: string;
  orderItems: {
    id: string;
    quantity: number;
    price: number;
    product: {
      title: string;
      image: string;
    };
  }[];
}

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      fetchOrder(orderId);
    }
  }, [orderId]);

  const fetchOrder = async (orderIdParam: string) => {
    try {
      const response = await fetch(`/api/orders?orderId=${orderIdParam}`);
      if (response.ok) {
        const orderData = await response.json();
        setOrder(orderData);
      }
    } catch (error) {
      console.error("Failed to fetch order:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-indigo-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Order Confirmed!
            </h1>
            <p className="text-xl text-gray-600">
              Thank you for your sustainable purchase
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">
                  Order #{order?.id || "N/A"}
                </h2>
                <p className="text-gray-600">
                  We've sent a confirmation email with your order details and
                  tracking information.
                </p>
                {order && (
                  <p className="text-lg font-semibold text-green-600 mt-2">
                    Total: ${order.total.toFixed(2)}
                  </p>
                )}
              </div>

              {order && order.orderItems.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Order Items:</h3>
                  <div className="space-y-2">
                    {order.orderItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center py-2 border-b"
                      >
                        <div>
                          <span className="font-medium">
                            {item.product.title}
                          </span>
                          <span className="text-gray-600 ml-2">
                            x{item.quantity}
                          </span>
                        </div>
                        <span className="font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Package className="h-12 w-12 text-cyan-600 mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">Order Processing</h3>
                  <p className="text-sm text-gray-600">
                    We're preparing your items
                  </p>
                </div>
                <div className="text-center">
                  <Truck className="h-12 w-12 text-indigo-600 mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">Shipping</h3>
                  <p className="text-sm text-gray-600">
                    Free delivery in 3-5 days
                  </p>
                </div>
                <div className="text-center">
                  <Heart className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">Impact</h3>
                  <p className="text-sm text-gray-600">
                    Helping the environment
                  </p>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-green-800 mb-2">
                  🌱 Environmental Impact
                </h3>
                <p className="text-green-700 text-sm">
                  By choosing second-hand items, you've helped save
                  approximately 2.3 kg of CO2 emissions and diverted waste from
                  landfills. Thank you for shopping sustainably!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button className="bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700">
                    Track Your Order
                  </Button>
                </Link>
                <Link href="/browse">
                  <Button variant="outline">Continue Shopping</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Need help with your order? Contact our support team.
            </p>
            <Button variant="ghost" asChild>
              <Link href="/support">Get Support</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
