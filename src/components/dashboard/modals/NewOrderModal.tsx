"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ShoppingCart } from "lucide-react"

interface NewOrderModalProps {
  isOpen: boolean
  onClose: () => void
}

export const NewOrderModal: React.FC<NewOrderModalProps> = ({ isOpen, onClose }) => {
  const [newOrder, setNewOrder] = useState({
    customer: '',
    product: '',
    quantity: '',
    price: ''
  })

  const handleSave = () => {
    console.log('Yeni sipariş:', newOrder)
    onClose()
    setNewOrder({customer: '', product: '', quantity: '', price: ''})
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Yeni Sipariş Oluştur</DialogTitle>
          <DialogDescription>
            Müşteri için yeni bir sipariş oluşturun.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="customer" className="text-right">Müşteri</Label>
            <Select value={newOrder.customer} onValueChange={(value) => setNewOrder({...newOrder, customer: value})}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Müşteri seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ahmet">Ahmet Yılmaz</SelectItem>
                <SelectItem value="fatma">Fatma Demir</SelectItem>
                <SelectItem value="mehmet">Mehmet Kaya</SelectItem>
                <SelectItem value="ayse">Ayşe Özkan</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="product" className="text-right">Ürün</Label>
            <Select value={newOrder.product} onValueChange={(value) => setNewOrder({...newOrder, product: value})}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Ürün seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kulaklık">Wireless Kulaklık</SelectItem>
                <SelectItem value="saat">Akıllı Saat</SelectItem>
                <SelectItem value="çanta">Laptop Çantası</SelectItem>
                <SelectItem value="hub">USB-C Hub</SelectItem>
                <SelectItem value="mouse">Kablosuz Mouse</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="quantity" className="text-right">Adet</Label>
            <Input
              id="quantity"
              type="number"
              value={newOrder.quantity}
              onChange={(e) => setNewOrder({...newOrder, quantity: e.target.value})}
              className="col-span-3"
              placeholder="1"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right">Fiyat</Label>
            <Input
              id="price"
              value={newOrder.price}
              onChange={(e) => setNewOrder({...newOrder, price: e.target.value})}
              className="col-span-3"
              placeholder="₺149.99"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>İptal</Button>
          <Button type="submit" onClick={handleSave}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            Sipariş Oluştur
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


