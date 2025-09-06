import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Recycle, Heart, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
            Discover Sustainable
            <span className="text-primary"> Second-Hand</span> Treasures
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join our community of eco-conscious shoppers. Find unique pre-loved
            items, reduce waste, and give products a second life while saving
            money.
          </p>

          {/* Search Bar */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="What are you looking for?"
                className="pl-10 pr-4 h-12 text-base"
              />
            </div>
            <Button size="lg" className="h-12 px-8">
              Search
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-16">
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Recycle className="h-6 w-6 text-primary" />
              </div>
              <div className="mt-4 text-2xl font-bold text-foreground">
                50K+
              </div>
              <div className="text-sm text-muted-foreground">
                Items Saved from Waste
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="mt-4 text-2xl font-bold text-foreground">
                10K+
              </div>
              <div className="text-sm text-muted-foreground">
                Happy Community Members
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div className="mt-4 text-2xl font-bold text-foreground">95%</div>
              <div className="text-sm text-muted-foreground">
                Customer Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
