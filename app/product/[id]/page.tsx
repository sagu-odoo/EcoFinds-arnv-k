import { ProductDetails } from "@/components/product/product-details"
import { RelatedProducts } from "@/components/product/related-products"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

// Mock product data - in real app, fetch from database
const mockProduct = {
  id: "1",
  title: "Vintage Leather Jacket - Size M",
  price: 89.99,
  originalPrice: 150.0,
  condition: "Excellent",
  category: "Fashion",
  description:
    "Beautiful vintage leather jacket in excellent condition. Worn only a few times. Made from genuine leather with a classic design that never goes out of style. Perfect for fall and winter seasons.",
  images: [
    "/vintage-leather-jacket-front.jpg",
    "/vintage-leather-jacket-back.jpg",
    "/vintage-leather-jacket-detail.jpg",
  ],
  seller: {
    name: "Sarah M.",
    rating: 4.8,
    reviewCount: 127,
    joinDate: "2023",
    avatar: "/seller-avatar.jpg",
  },
  location: "San Francisco, CA",
  shipping: {
    localPickup: true,
    shipping: true,
    shippingCost: 8.99,
  },
  sustainability: {
    co2Saved: "12.5 kg",
    wasteReduced: "1 item",
  },
  createdAt: "2024-01-15",
}

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  // In real app, fetch product by ID
  const product = mockProduct

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductDetails product={product} />
        <div className="mt-16">
          <RelatedProducts currentProductId={product.id} category={product.category} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
