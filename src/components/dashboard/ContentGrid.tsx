"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Package, ShoppingCart, Eye, MoreVertical } from "lucide-react"

const ContentGrid = () => {
  const topProducts = [
    { name: "Wireless Kulaklık", sales: 1250, revenue: "₺187,500", growth: "+15%" },
    { name: "Akıllı Saat", sales: 890, revenue: "₺267,000", growth: "+8%" },
    { name: "Laptop Çantası", sales: 650, revenue: "₺97,500", growth: "+22%" },
    { name: "USB-C Hub", sales: 430, revenue: "₺64,500", growth: "-5%" },
    { name: "Kablosuz Mouse", sales: 320, revenue: "₺24,000", growth: "+3%" }
  ]

  const recentOrders = [
    { id: "#ORD-001", customer: "Ahmet Yılmaz", product: "Wireless Kulaklık", amount: "₺149.99", status: "Teslim Edildi", date: "15 Ağu 2025" },
    { id: "#ORD-002", customer: "Fatma Demir", product: "Akıllı Saat", amount: "₺299.99", status: "Kargoda", date: "15 Ağu 2025" },
    { id: "#ORD-003", customer: "Mehmet Kaya", product: "Laptop Çantası", amount: "₺149.99", status: "Hazırlanıyor", date: "14 Ağu 2025" },
    { id: "#ORD-004", customer: "Ayşe Özkan", product: "USB-C Hub", amount: "₺149.99", status: "Beklemede", date: "14 Ağu 2025" }
  ]

  const recentActivities = [
    { user: "Ahmet Yılmaz", action: "Yeni sipariş oluşturdu", time: "2 dakika önce", amount: "₺149.99", status: "success" },
    { user: "Fatma Demir", action: "Profil güncelledi", time: "5 dakika önce", amount: null, status: "info" },
    { user: "Mehmet Kaya", action: "Ödeme tamamladı", time: "10 dakika önce", amount: "₺299.50", status: "success" },
    { user: "Okan Sever", action: "Ürün iade etti", time: "25 dakika önce", amount: "-₺89.99", status: "warning" },
    { user: "Zeynep Kılıç", action: "Hesap oluşturdu", time: "1 saat önce", amount: null, status: "success" }
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 my-8">
      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              En Çok Satan Ürünler
            </span>
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <Package className="h-5 w-5 text-gray-500" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {product.sales} satış
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {product.revenue}
                  </p>
                  <p className={`text-xs ${
                    product.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.growth}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Son Siparişler
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {order.id}
                  </p>
                  <p className="text-xs text-gray-500">{order.customer}</p>
                  <p className="text-xs text-gray-500">{order.product}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-sm font-medium">{order.amount}</p>
                  <Badge variant={
                    order.status === 'Teslim Edildi' ? 'default' :
                    order.status === 'Kargoda' ? 'secondary' :
                    order.status === 'Hazırlanıyor' ? 'destructive' : 'outline'
                  }>
                    {order.status}
                  </Badge>
                  <p className="text-xs text-gray-500">{order.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Son Aktiviteler</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">
                    {activity.user.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.user}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  {activity.amount && (
                    <Badge variant={
                      activity.status === 'success' ? 'default' :
                      activity.status === 'warning' ? 'destructive' : 'secondary'
                    }>
                      {activity.amount}
                    </Badge>
                  )}
                  <div className={`h-2 w-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="w-full mt-4">
            <Eye className="h-4 w-4 mr-2" />
            Tümünü Görüntüle
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default ContentGrid
