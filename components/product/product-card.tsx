"use client"

import type React from "react"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, MapPin, ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"

interface ProductCardProps {
  product: {
    id: string
    title: string
    price: number
    originalPrice?: number
    condition: string
    image: string
    seller: string
    location: string
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const savings = product.originalPrice ? product.originalPrice - product.price : 0
  const { dispatch } = useCart()
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsAddingToCart(true)
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        seller: product.seller,
        condition: product.condition,
      },
    })
    setTimeout(() => setIsAddingToCart(false), 500)
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.image || "/placeholder.svg?height=300&width=300"}
            alt={product.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </Link>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-background/80 backdrop-blur-sm"
        >
          <Heart className="h-4 w-4" />
        </Button>
        {product.originalPrice && (
          <Badge className="absolute top-2 left-2 bg-destructive">Save ${savings.toFixed(0)}</Badge>
        )}
      </div>

      <CardContent className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center space-x-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {product.condition}
          </Badge>
        </div>

        <div className="flex items-baseline space-x-2 mb-2">
          <span className="text-lg font-bold text-foreground">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <span>{product.seller}</span>
          <div className="flex items-center space-x-1">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{product.location}</span>
          </div>
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={isAddingToCart}
          className="w-full bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700"
          size="sm"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isAddingToCart ? "Adding..." : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  )
}
