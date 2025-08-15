"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Star } from "lucide-react"

interface ReviewsModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ReviewsModal: React.FC<ReviewsModalProps> = ({ isOpen, onClose }) => {
  const reviews = [
    { name: "Ahmet Y.", rating: 5, comment: "Çok hızlı kargo, ürün mükemmel!", product: "Wireless Kulaklık", date: "2 gün önce" },
    { name: "Fatma D.", rating: 4, comment: "Kaliteli ürün, tavsiye ederim", product: "Akıllı Saat", date: "1 hafta önce" },
    { name: "Mehmet K.", rating: 5, comment: "Tam aradığım özellikler", product: "USB-C Hub", date: "2 hafta önce" },
    { name: "Ayşe Ö.", rating: 3, comment: "İyi ama biraz pahalı", product: "Laptop Çantası", date: "3 hafta önce" }
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Müşteri Değerlendirmeleri</DialogTitle>
          <DialogDescription>Son yapılan müşteri değerlendirmeleri</DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4 max-h-96 overflow-y-auto">
          {reviews.map((review, index) => (
            <div key={index} className="p-3 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{review.name}</span>
                  <div className="flex">
                    {Array.from({length: 5}).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-gray-500">{review.date}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{review.comment}</p>
              <p className="text-xs text-gray-500">Ürün: {review.product}</p>
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button onClick={onClose}>Kapat</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


