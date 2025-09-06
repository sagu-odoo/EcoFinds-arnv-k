import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Shirt, Smartphone, Home, Book, Gamepad2, Camera } from "lucide-react"

const categories = [
  {
    name: "Fashion",
    icon: Shirt,
    count: "12,450",
    href: "/browse/fashion",
    image: "/sustainable-fashion-clothes.jpg",
  },
  {
    name: "Electronics",
    icon: Smartphone,
    count: "8,230",
    href: "/browse/electronics",
    image: "/refurbished-electronics-devices.jpg",
  },
  {
    name: "Home & Garden",
    icon: Home,
    count: "15,670",
    href: "/browse/home-garden",
    image: "/home-decor-furniture-plants.jpg",
  },
  {
    name: "Books",
    icon: Book,
    count: "9,840",
    href: "/browse/books",
    image: "/used-books-library-collection.jpg",
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    count: "4,560",
    href: "/browse/gaming",
    image: "/video-games-consoles-retro.jpg",
  },
  {
    name: "Photography",
    icon: Camera,
    count: "2,890",
    href: "/browse/photography",
    image: "/vintage-cameras-photography-equipment.jpg",
  },
]

export function FeaturedCategories() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">Shop by Category</h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Discover amazing pre-loved items across all your favorite categories
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.name} href={category.href}>
                <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{category.name}</h3>
                          <p className="text-sm text-muted-foreground">{category.count} items</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
