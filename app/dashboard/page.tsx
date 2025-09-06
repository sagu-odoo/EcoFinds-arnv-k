"use client";

import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { MyListings } from "@/components/dashboard/my-listings"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { Header } from "@/components/header"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DashboardNav />
          </div>
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Manage your listings and track your sales</p>
            </div>
            <DashboardStats />
            <MyListings />
          </div>
        </div>
      </div>
    </div>
  )
}
