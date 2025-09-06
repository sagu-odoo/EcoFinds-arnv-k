"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { Header } from "@/components/header"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Search, Filter } from "lucide-react"

export default function FavoritesPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const session = await authClient.getSession();
        if (!session.data?.session) {
          router.push("/login");
          return;
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Auth check failed:", error);
        router.push("/login");
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  const favoriteItems = [
    {
      id: "fav-1",
      title: "Vintage Denim Jacket",
      price: 45,
      originalPrice: 120,
      condition: "Good",
      image: "/vintage-denim-jacket.png",
      seller: "Emma Wilson",
      location: "Portland, OR",
    },
    {
      id: "fav-2",
      title: "Designer Leather Boots",
      price: 89,
      originalPrice: 250,
      condition: "Excellent",
      image: "/leather-boots.jpg",
      seller: "Michael Chen",
      location: "Seattle, WA",
    },
    {
      id: "fav-3",
      title: "Retro Film Camera",
      price: 125,
      condition: "Good",
      image: "/vintage-camera.png",
      seller: "Sarah Davis",
      location: "San Francisco, CA",
    },
    {
      id: "fav-4",
      title: "Handmade Ceramic Vase",
      price: 35,
      originalPrice: 80,
      condition: "Like New",
      image: "/ceramic-vase.png",
      seller: "Alex Johnson",
      location: "Los Angeles, CA",
    },
  ]

  const filteredItems = favoriteItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.seller.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
              <h1 className="text-3xl font-bold text-foreground mb-2">My Favorites</h1>
              <p className="text-muted-foreground">Items you've saved for later</p>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search your favorites..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            ) : favoriteItems.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Heart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
                  <p className="text-gray-600 mb-6">Start browsing and save items you love to see them here!</p>
                  <Button asChild>
                    <a href="/browse">Start Browsing</a>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <Search className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <h2 className="text-xl font-semibold mb-2">No results found</h2>
                  <p className="text-gray-600">Try adjusting your search terms or browse all your favorites.</p>
                </CardContent>
              </Card>
            )}

            {filteredItems.length > 0 && (
              <div className="text-center">
                <p className="text-muted-foreground">
                  Showing {filteredItems.length} of {favoriteItems.length} favorite items
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
