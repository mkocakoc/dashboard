"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, ShoppingCart, Package, TrendingUp, Star, Settings } from "lucide-react"

// Modal imports
import { 
  NewUserModal, 
  NewOrderModal, 
  NewProductModal, 
  ReportModal, 
  ReviewsModal, 
  SettingsModal 
} from './modals'

const QuickActions = () => {
  // Modal states
  const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false)
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false)
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false)
  const [isReportModalOpen, setIsReportModalOpen] = useState(false)
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false)
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Hızlı İşlemler</CardTitle>
        <CardDescription>
          Sık kullanılan özellikler ve kısayollar
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {/* New User Modal */}
          <Button 
            className="h-20 flex-col space-y-2"
            onClick={() => setIsNewUserModalOpen(true)}
          >
            <Users className="h-6 w-6" />
            <span className="text-xs">Yeni Kullanıcı</span>
          </Button>

          {/* New Order Modal */}
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setIsNewOrderModalOpen(true)}
          >
            <ShoppingCart className="h-6 w-6" />
            <span className="text-xs">Sipariş Oluştur</span>
          </Button>

          {/* New Product Modal */}
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setIsNewProductModalOpen(true)}
          >
            <Package className="h-6 w-6" />
            <span className="text-xs">Ürün Ekle</span>
          </Button>

          {/* Report Modal */}
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setIsReportModalOpen(true)}
          >
            <TrendingUp className="h-6 w-6" />
            <span className="text-xs">Rapor Oluştur</span>
          </Button>

          {/* Reviews Modal */}
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setIsReviewsModalOpen(true)}
          >
            <Star className="h-6 w-6" />
            <span className="text-xs">Değerlendirmeler</span>
          </Button>

          {/* Settings Modal */}
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setIsSettingsModalOpen(true)}
          >
            <Settings className="h-6 w-6" />
            <span className="text-xs">Ayarlar</span>
          </Button>
        </div>
      </CardContent>

      {/* Modals */}
      <NewUserModal 
        isOpen={isNewUserModalOpen} 
        onClose={() => setIsNewUserModalOpen(false)} 
      />
      <NewOrderModal 
        isOpen={isNewOrderModalOpen} 
        onClose={() => setIsNewOrderModalOpen(false)} 
      />
      <NewProductModal 
        isOpen={isNewProductModalOpen} 
        onClose={() => setIsNewProductModalOpen(false)} 
      />
      <ReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
      />
      <ReviewsModal 
        isOpen={isReviewsModalOpen} 
        onClose={() => setIsReviewsModalOpen(false)} 
      />
      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
      />
    </Card>
  )
}

export default QuickActions
