"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

interface Condition {
  id: string;
  value: string;
  label: string;
}

interface Location {
  id: string;
  value: string;
  label: string;
}

export function BrowseFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);

  // Initialize filters from URL parameters
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const conditionParam = searchParams.get("condition");
    const locationParam = searchParams.get("location");
    const minPriceParam = searchParams.get("minPrice");
    const maxPriceParam = searchParams.get("maxPrice");

    if (categoryParam) {
      setSelectedCategories(categoryParam.split(","));
    }
    if (conditionParam) {
      setSelectedConditions(conditionParam.split(","));
    }
    if (locationParam) {
      setSelectedLocations(locationParam.split(","));
    }
    if (minPriceParam || maxPriceParam) {
      setPriceRange([
        minPriceParam ? parseInt(minPriceParam) : 0,
        maxPriceParam ? parseInt(maxPriceParam) : 500,
      ]);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesResponse, conditionsResponse, locationsResponse] =
          await Promise.all([
            fetch("/api/categories"),
            fetch("/api/conditions"),
            fetch("/api/locations"),
          ]);

        const categoriesData = await categoriesResponse.json();
        const conditionsData = await conditionsResponse.json();
        const locationsData = await locationsResponse.json();

        if (categoriesData.categories) {
          setCategories(categoriesData.categories);
        }
        if (conditionsData.conditions) {
          setConditions(conditionsData.conditions);
        }
        if (locationsData.locations) {
          setLocations(locationsData.locations);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };
    fetchData();
  }, []);

  // Update URL when filters change
  const updateURL = (updates: Record<string, string | string[] | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || (Array.isArray(value) && value.length === 0)) {
        params.delete(key);
      } else if (Array.isArray(value)) {
        params.set(key, value.join(","));
      } else {
        params.set(key, value);
      }
    });

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const activeFiltersCount =
    selectedCategories.length +
    selectedConditions.length +
    selectedLocations.length;

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedConditions([]);
    setSelectedLocations([]);
    setPriceRange([0, 500]);
    updateURL({
      category: null,
      condition: null,
      location: null,
      minPrice: null,
      maxPrice: null,
    });
  };

  const removeFilter = (type: string, value: string) => {
    switch (type) {
      case "category":
        const newCategories = selectedCategories.filter((c) => c !== value);
        setSelectedCategories(newCategories);
        updateURL({ category: newCategories });
        break;
      case "condition":
        const newConditions = selectedConditions.filter((c) => c !== value);
        setSelectedConditions(newConditions);
        updateURL({ condition: newConditions });
        break;
      case "location":
        const newLocations = selectedLocations.filter((l) => l !== value);
        setSelectedLocations(newLocations);
        updateURL({ location: newLocations });
        break;
    }
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...selectedCategories, categoryId]
      : selectedCategories.filter((c) => c !== categoryId);
    setSelectedCategories(newCategories);
    updateURL({ category: newCategories });
  };

  const handleConditionChange = (conditionId: string, checked: boolean) => {
    const newConditions = checked
      ? [...selectedConditions, conditionId]
      : selectedConditions.filter((c) => c !== conditionId);
    setSelectedConditions(newConditions);
    updateURL({ condition: newConditions });
  };

  const handleLocationChange = (locationId: string, checked: boolean) => {
    const newLocations = checked
      ? [...selectedLocations, locationId]
      : selectedLocations.filter((l) => l !== locationId);
    setSelectedLocations(newLocations);
    updateURL({ location: newLocations });
  };

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
    updateURL({
      minPrice: value[0] > 0 ? value[0].toString() : null,
      maxPrice: value[1] < 500 ? value[1].toString() : null,
    });
  };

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
          <CardContent className="space-y-2">
            <div className="flex flex-wrap gap-1">
              {selectedCategories.map((category) => (
                <Badge
                  key={category}
                  variant="secondary"
                  className="flex items-center gap-1"
                >
                  {categories.find((c) => c.id === category)?.name}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("category", category)}
                  />
                </Badge>
              ))}
              {selectedConditions.map((condition) => (
                <Badge
                  key={condition}
                  variant="secondary"
                  className="flex items-center gap-1"
                >
                  {conditions.find((c) => c.id === condition)?.label}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("condition", condition)}
                  />
                </Badge>
              ))}
              {selectedLocations.map((location) => (
                <Badge
                  key={location}
                  variant="secondary"
                  className="flex items-center gap-1"
                >
                  {locations.find((l) => l.id === location)?.label}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeFilter("location", location)}
                  />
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
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            max={500}
            step={10}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="min-price" className="text-xs">
                Min
              </Label>
              <Input
                id="min-price"
                type="number"
                value={priceRange[0]}
                onChange={(e) =>
                  handlePriceChange([
                    parseInt(e.target.value) || 0,
                    priceRange[1],
                  ])
                }
                placeholder="Min"
                className="h-8"
              />
            </div>
            <div>
              <Label htmlFor="max-price" className="text-xs">
                Max
              </Label>
              <Input
                id="max-price"
                type="number"
                value={priceRange[1]}
                onChange={(e) =>
                  handlePriceChange([
                    priceRange[0],
                    parseInt(e.target.value) || 500,
                  ])
                }
                placeholder="Max"
                className="h-8"
              />
            </div>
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
            <div
              key={category.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={category.id}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={(checked) =>
                    handleCategoryChange(category.id, checked as boolean)
                  }
                />
                <Label htmlFor={category.id} className="text-sm cursor-pointer">
                  {category.name}
                </Label>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Conditions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Condition</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {conditions.map((condition) => (
            <div
              key={condition.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={condition.id}
                  checked={selectedConditions.includes(condition.id)}
                  onCheckedChange={(checked) =>
                    handleConditionChange(condition.id, checked as boolean)
                  }
                />
                <Label
                  htmlFor={condition.id}
                  className="text-sm cursor-pointer"
                >
                  {condition.label}
                </Label>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Locations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {locations.map((location) => (
            <div
              key={location.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={location.id}
                  checked={selectedLocations.includes(location.id)}
                  onCheckedChange={(checked) =>
                    handleLocationChange(location.id, checked as boolean)
                  }
                />
                <Label htmlFor={location.id} className="text-sm cursor-pointer">
                  {location.label}
                </Label>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
