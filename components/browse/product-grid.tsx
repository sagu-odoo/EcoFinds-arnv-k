import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"

// Mock products data - expanded for browse page
const mockProducts = [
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
    id: "2",
    title: "iPhone 12 - Unlocked",
    price: 450.0,
    originalPrice: 599.0,
    condition: "Like New",
    image: "/iphone-12-unlocked.jpg",
    seller: "Mike R.",
    location: "Oakland, CA",
  },
  {
    id: "3",
    title: "Vintage Camera - Canon AE-1",
    price: 180.0,
    condition: "Good",
    image: "/vintage-camera-canon.jpg",
    seller: "Emma L.",
    location: "Berkeley, CA",
  },
  {
    id: "4",
    title: "Denim Jacket - Vintage Style",
    price: 45.99,
    originalPrice: 80.0,
    condition: "Good",
    image: "/denim-jacket-vintage.jpg",
    seller: "Alex K.",
    location: "San Jose, CA",
  },
  {
    id: "5",
    title: "Wool Coat - Classic Black",
    price: 120.0,
    originalPrice: 200.0,
    condition: "Like New",
    image: "/wool-coat-black.jpg",
    seller: "Lisa M.",
    location: "Palo Alto, CA",
  },
  {
    id: "6",
    title: "Bomber Jacket - Green",
    price: 65.0,
    condition: "Excellent",
    image: "/bomber-jacket-green.jpg",
    seller: "David S.",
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
    id: "8",
    title: "Vintage Vinyl Records Collection",
    price: 125.0,
    condition: "Good",
    image: "/vintage-vinyl-records.jpg",
    seller: "Robert K.",
    location: "Berkeley, CA",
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
  {
    id: "10",
    title: "Gaming Chair - Ergonomic",
    price: 220.0,
    originalPrice: 400.0,
    condition: "Good",
    image: "/gaming-chair-ergonomic.jpg",
    seller: "Chris T.",
    location: "Palo Alto, CA",
  },
  {
    id: "11",
    title: "Acoustic Guitar - Yamaha",
    price: 150.0,
    originalPrice: 250.0,
    condition: "Excellent",
    image: "/acoustic-guitar-yamaha.jpg",
    seller: "Amanda R.",
    location: "San Francisco, CA",
  },
  {
    id: "12",
    title: "Vintage Typewriter - Royal",
    price: 95.0,
    condition: "Fair",
    image: "/vintage-typewriter-royal.jpg",
    seller: "Thomas H.",
    location: "Oakland, CA",
  },
]

export function ProductGrid() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center space-x-2 pt-8">
        <Button variant="outline" disabled>
          Previous
        </Button>
        <Button variant="default">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
        <Button variant="outline">4</Button>
        <Button variant="outline">5</Button>
        <Button variant="outline">Next</Button>
      </div>
    </div>
  )
}
