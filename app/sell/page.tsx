"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { SellForm } from "@/components/sell/sell-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Leaf, Upload, DollarSign, Users } from "lucide-react"

const benefits = [
  {
    icon: Leaf,
    title: "Make an Impact",
    description: "Help reduce waste by giving your items a second life",
  },
  {
    icon: DollarSign,
    title: "Earn Money",
    description: "Turn your unused items into cash quickly and easily",
  },
  {
    icon: Users,
    title: "Join Community",
    description: "Connect with eco-conscious buyers who value sustainability",
  },
  {
    icon: Upload,
    title: "Easy Listing",
    description: "List your items in minutes with our simple process",
  },
]

export default function SellPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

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
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Benefits */}
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">Start Selling on EcoFinds</h1>
              <p className="mt-4 text-lg text-muted-foreground text-pretty">
                Turn your pre-loved items into cash while making a positive environmental impact. Join thousands of
                sellers in our sustainable marketplace.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="flex items-start space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground text-pretty">{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 p-6 bg-muted/50 rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">Seller Protection</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Secure payment processing</li>
                <li>• Buyer verification system</li>
                <li>• Dispute resolution support</li>
                <li>• No listing fees</li>
              </ul>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>List Your Item</CardTitle>
                <CardDescription>Fill out the details below to list your item on EcoFinds</CardDescription>
              </CardHeader>
              <CardContent>
                <SellForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
