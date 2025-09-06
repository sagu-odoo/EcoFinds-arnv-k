import { ProductDetails } from "@/components/product/product-details";
import { RelatedProducts } from "@/components/product/related-products";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { notFound } from "next/navigation";
import prisma from "@/lib/db";

interface ProductPageProps {
  params: {
    id: string;
  };
}

async function getProduct(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        condition: true,
        location: true,
        user: true,
      },
    });

    if (!product) {
      return null;
    }

    return {
      id: product.id,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice || undefined,
      condition: product.condition.label,
      category: product.category.name,
      description: product.description || "No description available",
      images: product.images.length > 0 ? product.images : ["/placeholder.svg"],
      seller: {
        name: `${product.user.firstName} ${product.user.lastName}`,
        rating: 4.8, // Default rating
        reviewCount: 12, // Default count
        joinDate: product.user.createdAt.getFullYear().toString(),
        avatar: product.user.avatar || "/placeholder-avatar.jpg",
      },
      location: product.location.label,
      shipping: {
        localPickup: true,
        shipping: true,
        shippingCost: 8.99,
      },
      sustainability: {
        co2Saved: "12.5 kg",
        wasteReduced: "1 item",
      },
      createdAt: product.createdAt.toISOString(),
    };
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductDetails product={product} />
        <div className="mt-16">
          <RelatedProducts
            currentProductId={product.id}
            category={product.category}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
