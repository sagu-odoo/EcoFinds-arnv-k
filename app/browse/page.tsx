import { BrowseHeader } from "@/components/browse/browse-header"
import { ProductGrid } from "@/components/browse/product-grid"
import { BrowseFilters } from "@/components/browse/browse-filters"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BrowseHeader />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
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
