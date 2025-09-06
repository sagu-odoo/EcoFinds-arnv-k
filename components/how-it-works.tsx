import { Card, CardContent } from "@/components/ui/card"
import { Search, ShoppingCart, Truck, Leaf } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Browse & Discover",
    description: "Search through thousands of pre-loved items from trusted sellers in your community.",
  },
  {
    icon: ShoppingCart,
    title: "Buy Safely",
    description: "Purchase with confidence using our secure payment system and buyer protection.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Get your sustainable finds delivered quickly or arrange local pickup.",
  },
  {
    icon: Leaf,
    title: "Make Impact",
    description: "Reduce waste, save money, and contribute to a more sustainable future.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">How EcoFinds Works</h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Join the circular economy in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card key={step.title} className="text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="mb-2 text-sm font-medium text-primary">Step {index + 1}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground text-pretty">{step.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
