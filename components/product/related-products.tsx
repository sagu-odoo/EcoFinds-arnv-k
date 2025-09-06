"use client";

import { useState, useEffect } from "react";
import { ProductCard } from "@/components/product/product-card";

interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  condition: string;
  image: string;
  seller: string;
  location: string;
  views: number;
  favorites: number;
  status: string;
}

interface RelatedProductsProps {
  currentProductId: string;
  category: string;
}

export function RelatedProducts({
  currentProductId,
  category,
}: RelatedProductsProps) {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();
        if (data.products) {
          // Filter out current product and limit to 4 items
          // In a real app, you'd filter by category and use more sophisticated matching
          const filtered = data.products
            .filter((product: Product) => product.id !== currentProductId)
            .slice(0, 4);
          setRelatedProducts(filtered);
        }
      } catch (error) {
        console.error("Failed to fetch related products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRelatedProducts();
  }, [currentProductId, category]);

  if (loading) {
    return (
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-6">
          Similar Items
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-2xl font-bold text-foreground mb-6">Similar Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
