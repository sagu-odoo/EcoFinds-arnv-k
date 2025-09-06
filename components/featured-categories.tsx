"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Shirt, Smartphone, Home, Book, Gamepad2, Camera } from "lucide-react";

interface Category {
  id: string;
  name: string;
  count?: number;
}

const categoryIcons: Record<string, any> = {
  "Fashion": Shirt,
  "Electronics": Smartphone,
  "Home & Garden": Home,
  "Books": Book,
  "Gaming": Gamepad2,
  "Photography": Camera,
};

export function FeaturedCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories");
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">Featured Categories</h2>
            <p className="text-muted-foreground mt-2">Discover sustainable finds in popular categories</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-32 bg-muted rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Featured Categories</h2>
          <p className="text-muted-foreground mt-2">Discover sustainable finds in popular categories</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.slice(0, 6).map((category) => {
            const Icon = categoryIcons[category.name] || Smartphone;
            const href = `/browse?category=${category.id}`;
            
            return (
              <Link key={category.name} href={href}>
                <Card className="group hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {category.count || 0} items
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}</div>
      </div>
    </section>
  );
}
