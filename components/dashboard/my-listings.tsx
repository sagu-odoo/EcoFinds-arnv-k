import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Edit, Trash2, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock listings data
const mockListings = [
  {
    id: "1",
    title: "Vintage Leather Jacket - Size M",
    price: 89.99,
    status: "active",
    views: 234,
    favorites: 12,
    image: "/vintage-leather-jacket-front.jpg",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "iPhone 12 - Unlocked",
    price: 450.0,
    status: "sold",
    views: 567,
    favorites: 28,
    image: "/iphone-12-unlocked.jpg",
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    title: "Vintage Camera - Canon AE-1",
    price: 180.0,
    status: "active",
    views: 89,
    favorites: 5,
    image: "/vintage-camera-canon.jpg",
    createdAt: "2024-01-12",
  },
]

export function MyListings() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>My Listings</CardTitle>
        <Button asChild>
          <a href="/sell">Add New Listing</a>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockListings.map((listing) => (
            <div key={listing.id} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
              <img
                src={listing.image || "/placeholder.svg?height=80&width=80"}
                alt={listing.title}
                className="h-20 w-20 object-cover rounded-lg"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">{listing.title}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-lg font-bold text-foreground">${listing.price}</span>
                  <Badge variant={listing.status === "active" ? "default" : "secondary"}>{listing.status}</Badge>
                </div>
                <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Eye className="h-3 w-3" />
                    <span>{listing.views} views</span>
                  </div>
                  <span>❤️ {listing.favorites}</span>
                  <span>Listed {new Date(listing.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
