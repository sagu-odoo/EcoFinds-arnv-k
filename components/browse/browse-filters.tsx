"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

const categories = [
  { id: "fashion", label: "Fashion", count: 342 },
  { id: "electronics", label: "Electronics", count: 189 },
  { id: "home-garden", label: "Home & Garden", count: 267 },
  { id: "books", label: "Books", count: 156 },
  { id: "gaming", label: "Gaming", count: 98 },
  { id: "photography", label: "Photography", count: 67 },
  { id: "sports", label: "Sports & Outdoors", count: 134 },
  { id: "toys", label: "Toys & Games", count: 89 },
]

const conditions = [
  { id: "new", label: "New", count: 45 },
  { id: "like-new", label: "Like New", count: 234 },
  { id: "excellent", label: "Excellent", count: 456 },
  { id: "good", label: "Good", count: 389 },
  { id: "fair", label: "Fair", count: 123 },
]

const locations = [
  { id: "san-francisco", label: "San Francisco, CA", count: 234 },
  { id: "oakland", label: "Oakland, CA", count: 156 },
  { id: "berkeley", label: "Berkeley, CA", count: 89 },
  { id: "san-jose", label: "San Jose, CA", count: 167 },
  { id: "palo-alto", label: "Palo Alto, CA", count: 78 },
]

export function BrowseFilters() {
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedConditions, setSelectedConditions] = useState<string[]>([])
  const [selectedLocations, setSelectedLocations] = useState<string[]>([])

  const activeFiltersCount = selectedCategories.length + selectedConditions.length + selectedLocations.length

  const clearAllFilters = () => {
    setSelectedCategories([])
    setSelectedConditions([])
    setSelectedLocations([])
    setPriceRange([0, 500])
  }

  const removeFilter = (type: string, value: string) => {
    switch (type) {
      case "category":
        setSelectedCategories((prev) => prev.filter((c) => c !== value))
        break
      case "condition":
        setSelectedConditions((prev) => prev.filter((c) => c !== value))
        break
      case "location":
        setSelectedLocations((prev) => prev.filter((l) => l !== value))
        break
    }
  }

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Active Filters</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {selectedCategories.map((category) => (
                <Badge key={category} variant="secondary" className="flex items-center gap-1">
                  {categories.find((c) => c.id === category)?.label}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeFilter("category", category)} />
                </Badge>
              ))}
              {selectedConditions.map((condition) => (
                <Badge key={condition} variant="secondary" className="flex items-center gap-1">
                  {conditions.find((c) => c.id === condition)?.label}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeFilter("condition", condition)} />
                </Badge>
              ))}
              {selectedLocations.map((location) => (
                <Badge key={location} variant="secondary" className="flex items-center gap-1">
                  {locations.find((l) => l.id === location)?.label}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeFilter("location", location)} />
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={500} step={5} className="w-full" />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={category.id}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedCategories((prev) => [...prev, category.id])
                    } else {
                      setSelectedCategories((prev) => prev.filter((c) => c !== category.id))
                    }
                  }}
                />
                <Label htmlFor={category.id} className="text-sm cursor-pointer">
                  {category.label}
                </Label>
              </div>
              <span className="text-xs text-muted-foreground">{category.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Condition */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Condition</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {conditions.map((condition) => (
            <div key={condition.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={condition.id}
                  checked={selectedConditions.includes(condition.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedConditions((prev) => [...prev, condition.id])
                    } else {
                      setSelectedConditions((prev) => prev.filter((c) => c !== condition.id))
                    }
                  }}
                />
                <Label htmlFor={condition.id} className="text-sm cursor-pointer">
                  {condition.label}
                </Label>
              </div>
              <span className="text-xs text-muted-foreground">{condition.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {locations.map((location) => (
            <div key={location.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={location.id}
                  checked={selectedLocations.includes(location.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedLocations((prev) => [...prev, location.id])
                    } else {
                      setSelectedLocations((prev) => prev.filter((l) => l !== location.id))
                    }
                  }}
                />
                <Label htmlFor={location.id} className="text-sm cursor-pointer">
                  {location.label}
                </Label>
              </div>
              <span className="text-xs text-muted-foreground">{location.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Shipping Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Shipping</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="local-pickup" />
            <Label htmlFor="local-pickup" className="text-sm cursor-pointer">
              Local pickup available
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="free-shipping" />
            <Label htmlFor="free-shipping" className="text-sm cursor-pointer">
              Free shipping
            </Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
