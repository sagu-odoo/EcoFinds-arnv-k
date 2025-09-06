"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Share2,
  MapPin,
  Truck,
  Shield,
  Star,
  Leaf,
  Calendar,
  ShoppingCart,
} from "lucide-react";
import { useCart } from "@/contexts/cart-context";

interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  condition: string;
  category: string;
  description: string;
  images: string[];
  seller: {
    name: string;
    rating: number;
    reviewCount: number;
    joinDate: string;
    avatar: string;
  };
  location: string;
  shipping: {
    localPickup: boolean;
    shipping: boolean;
    shippingCost?: number;
  };
  sustainability: {
    co2Saved: string;
    wasteReduced: string;
  };
  createdAt: string;
}

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const { addToCart, state } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const router = useRouter();

  const savings = product.originalPrice
    ? product.originalPrice - product.price
    : 0;

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      await addToCart(product.id);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    setIsAddingToCart(true);
    try {
      await addToCart(product.id);
      router.push("/checkout");
    } catch (error) {
      console.error("Failed to add to cart:", error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Images */}
      <div className="space-y-4">
        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
          <img
            src={
              product.images[selectedImage] ||
              "/placeholder.svg?height=600&width=600"
            }
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>
        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 ${
                  selectedImage === index
                    ? "border-primary"
                    : "border-transparent"
                }`}
              >
                <img
                  src={image || "/placeholder.svg?height=150&width=150"}
                  alt={`${product.title} ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl font-bold text-foreground text-balance">
              {product.title}
            </h1>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsFavorited(!isFavorited)}
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFavorited ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2 mb-4">
            <Badge variant="secondary">{product.condition}</Badge>
            <Badge variant="outline">{product.category}</Badge>
          </div>

          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-foreground">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>



        {/* Seller Info */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={
                  product.seller.avatar || "/placeholder.svg?height=40&width=40"
                }
                alt={product.seller.name}
                className="h-10 w-10 rounded-full"
              />
              <div>
                <div className="font-semibold">{product.seller.name}</div>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>{product.seller.rating}</span>
                  <span>({product.seller.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Joined {product.seller.joinDate}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{product.location}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shipping Options */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Delivery Options</h3>
            <div className="space-y-2">
              {product.shipping.localPickup && (
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm">Local pickup available</span>
                </div>
              )}
              {product.shipping.shipping && (
                <div className="flex items-center space-x-2">
                  <Truck className="h-4 w-4 text-primary" />
                  <span className="text-sm">
                    Shipping available
                    {product.shipping.shippingCost &&
                      ` - $${product.shipping.shippingCost}`}
                  </span>
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-sm">Buyer protection included</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            className="w-full bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700"
            size="lg"
            onClick={handleBuyNow}
            disabled={isAddingToCart}
          >
            {isAddingToCart ? "Processing..." : "Buy Now"}
          </Button>
          <Button
            variant="outline"
            className="w-full bg-transparent"
            size="lg"
            onClick={handleAddToCart}
            disabled={isAddingToCart}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {isAddingToCart ? "Adding..." : "Add to Cart"}
          </Button>

        </div>

        {/* Description */}
        <div>
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-muted-foreground text-pretty">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}
