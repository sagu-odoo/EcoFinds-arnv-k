import { ProductGrid } from "@/components/browse/product-grid"
import { BrowseFilters } from "@/components/browse/browse-filters"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { notFound } from "next/navigation"

const categories = {
  fashion: { name: "Fashion", description: "Discover pre-loved clothing, shoes, and accessories" },
  electronics: { name: "Electronics", description: "Find refurbished phones, laptops, and gadgets" },
  "home-garden": { name: "Home & Garden", description: "Furniture, decor, and garden essentials" },
  books: { name: "Books", description: "Used books across all genres and topics" },
  gaming: { name: "Gaming", description: "Video games, consoles, and gaming accessories" },
  photography: { name: "Photography", description: "Cameras, lenses, and photography equipment" },
}

interface CategoryPageProps {
  params: {
    category: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const categoryInfo = categories[params.category as keyof typeof categories]

  if (!categoryInfo) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-3xl font-bold text-foreground">{categoryInfo.name}</h1>
            <Badge variant="secondary">1,247 items</Badge>
          </div>
          <p className="text-muted-foreground">{categoryInfo.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <BrowseFilters />
          </div>
          <div className="lg:col-span-3">
            <ProductGrid />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
