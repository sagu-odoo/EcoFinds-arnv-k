"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Edit, Trash2, Eye } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Listing {
  id: string;
  title: string;
  price: number;
  status: string;
  views: number;
  favorites: number;
  image: string;
  createdAt: string;
}

export function MyListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await fetch("/api/my-products");
      const data = await response.json();
      if (data.products) {
        setListings(
          data.products.map((product: any) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            status: product.status,
            views: product.views,
            favorites: product.favorites,
            image: product.images[0] || "/placeholder.svg",
            createdAt: product.createdAt,
          }))
        );
      }
    } catch (error) {
      console.error("Failed to fetch listings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) {
      return;
    }

    try {
      const response = await fetch(`/api/my-products?productId=${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setListings((prev) =>
          prev.filter((listing) => listing.id !== productId)
        );
      } else {
        const error = await response.json();
        alert(error.error || "Failed to delete listing");
      }
    } catch (error) {
      console.error("Failed to delete listing:", error);
      alert("Failed to delete listing");
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Listings</CardTitle>
          <Button asChild>
            <a href="/sell">Add New Listing</a>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse flex items-center space-x-4 p-4 border border-border rounded-lg"
              >
                <div className="h-20 w-20 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>My Listings</CardTitle>
        <Button asChild>
          <a href="/sell">Add New Listing</a>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="flex items-center space-x-4 p-4 border border-border rounded-lg"
            >
              <img
                src={listing.image || "/placeholder.svg?height=80&width=80"}
                alt={listing.title}
                className="h-20 w-20 object-cover rounded-lg"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">
                  {listing.title}
                </h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-lg font-bold text-foreground">
                    ${listing.price}
                  </span>
                  <Badge
                    variant={
                      listing.status === "active" ? "default" : "secondary"
                    }
                  >
                    {listing.status}
                  </Badge>
                </div>
                <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Eye className="h-3 w-3" />
                    <span>{listing.views} views</span>
                  </div>
                  <span>❤️ {listing.favorites}</span>
                  <span>
                    Listed {new Date(listing.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => handleDelete(listing.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
