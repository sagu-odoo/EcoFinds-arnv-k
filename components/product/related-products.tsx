import { ProductCard } from "@/components/product/product-card"

// Mock related products data
const mockRelatedProducts = [
  {
    id: "2",
    title: "Denim Jacket - Vintage Style",
    price: 45.99,
    originalPrice: 80.0,
    condition: "Good",
    image: "/denim-jacket-vintage.jpg",
    seller: "Mike R.",
    location: "Oakland, CA",
  },
  {
    id: "3",
    title: "Wool Coat - Classic Black",
    price: 120.0,
    originalPrice: 200.0,
    condition: "Like New",
    image: "/wool-coat-black.jpg",
    seller: "Emma L.",
    location: "Berkeley, CA",
  },
  {
    id: "4",
    title: "Bomber Jacket - Green",
    price: 65.0,
    condition: "Excellent",
    image: "/bomber-jacket-green.jpg",
    seller: "Alex K.",
    location: "San Jose, CA",
  },
  {
    id: "5",
    title: "Blazer - Navy Blue",
    price: 55.0,
    originalPrice: 95.0,
    condition: "Good",
    image: "/blazer-navy-blue.jpg",
    seller: "Lisa M.",
    location: "Palo Alto, CA",
  },
]

interface RelatedProductsProps {
  currentProductId: string
  category: string
}

export function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  // Filter out current product and limit to 4 items
  const relatedProducts = mockRelatedProducts.filter((product) => product.id !== currentProductId).slice(0, 4)

  return (
    <section>
      <h2 className="text-2xl font-bold text-foreground mb-6">Similar Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
