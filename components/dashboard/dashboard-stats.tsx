import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, Eye, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Total Earnings",
    value: "$1,234.56",
    change: "+12.5%",
    icon: DollarSign,
  },
  {
    title: "Active Listings",
    value: "23",
    change: "+2",
    icon: Package,
  },
  {
    title: "Total Views",
    value: "1,847",
    change: "+18.2%",
    icon: Eye,
  },
  {
    title: "Items Sold",
    value: "47",
    change: "+5",
    icon: TrendingUp,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-primary">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
