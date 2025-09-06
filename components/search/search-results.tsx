import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock search results - would be filtered based on query in real app
const mockSearchResults = [
  {
    id: "1",
    title: "Vintage Leather Jacket - Size M",
    price: 89.99,
    originalPrice: 150.0,
    condition: "Excellent",
    image: "/vintage-leather-jacket-front.jpg",
    seller: "Sarah M.",
    location: "San Francisco, CA",
  },
  {
    id: "7",
    title: "MacBook Air M1 - 256GB",
    price: 750.0,
    originalPrice: 999.0,
    condition: "Excellent",
    image: "/macbook-air-m1.jpg",
    seller: "Jennifer W.",
    location: "Oakland, CA",
  },
  {
    id: "9",
    title: "Designer Handbag - Coach",
    price: 180.0,
    originalPrice: 350.0,
    condition: "Like New",
    image: "/designer-handbag-coach.jpg",
    seller: "Maria G.",
    location: "San Jose, CA",
  },
]

interface SearchResultsProps {
  query: string
}

export function SearchResults({ query }: SearchResultsProps) {
  return (
    <div className="space-y-6">
      {/* Sort Options */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Showing {mockSearchResults.length} of 234 results</span>
        <Select defaultValue="relevance">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Most Relevant</SelectItem>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="distance">Nearest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockSearchResults.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-8">
        <Button variant="outline" size="lg">
          Load More Results
        </Button>
      </div>
    </div>
  )
}
