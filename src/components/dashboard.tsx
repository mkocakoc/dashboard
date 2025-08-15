"use client"

import { useState } from 'react'
import { Users, DollarSign, ShoppingCart, Activity } from "lucide-react"

// Component imports
import DashboardHeader from './dashboard/DashboardHeader'
import FilterSection from './dashboard/FilterSection'
import StatsGrid from './dashboard/StatsGrid'
import ChartsSection from './dashboard/charts/ChartsSection'
import ContentGrid from './dashboard/ContentGrid'
import QuickActions from './dashboard/QuickActions'

const Dashboard = () => {
  // Filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDateRange, setSelectedDateRange] = useState('month')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  // Stats data
  const stats = [
    {
      title: "Toplam Kullanıcı",
      value: "2,847",
      description: "+12% geçen aydan",
      icon: Users,
      trend: "up" as const,
      change: "+342"
    },
    {
      title: "Satışlar",
      value: "₺145,231",
      description: "+8% geçen haftadan",
      icon: DollarSign,
      trend: "up" as const,
      change: "+₺12,450"
    },
    {
      title: "Siparişler",
      value: "1,234",
      description: "-3% geçen günden",
      icon: ShoppingCart,
      trend: "down" as const,
      change: "-45"
    },
    {
      title: "Dönüşüm Oranı",
      value: "89.2%",
      description: "+5% geçen aydan",
      icon: Activity,
      trend: "up" as const,
      change: "+4.2%"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <DashboardHeader />

      {/* Main Content */}
      <main className="p-6">
        {/* Filter Section */}
        <FilterSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDateRange={selectedDateRange}
          setSelectedDateRange={setSelectedDateRange}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />

        {/* Stats Grid */}
        <StatsGrid stats={stats} />

        {/* Charts Section */}
        <ChartsSection />

        {/* Content Grid */}
        <ContentGrid />

        {/* Quick Actions */}
        <QuickActions />

        {/* Performance Metrics & System Status would go here */}
        {/* Notifications would go here */}
      </main>
    </div>
  )
}

export default Dashboard
