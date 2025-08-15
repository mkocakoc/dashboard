"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Download } from "lucide-react"

interface ReportModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose }) => {
  const handleGenerate = () => {
    console.log('Rapor oluşturuluyor...')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Rapor Oluştur</DialogTitle>
          <DialogDescription>Analiz raporu oluşturun ve dışa aktarın.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reportType" className="text-right">Rapor Tipi</Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Rapor tipini seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">Satış Raporu</SelectItem>
                <SelectItem value="users">Kullanıcı Raporu</SelectItem>
                <SelectItem value="products">Ürün Raporu</SelectItem>
                <SelectItem value="financial">Mali Rapor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dateRange" className="text-right">Tarih Aralığı</Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Tarih aralığı seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Bugün</SelectItem>
                <SelectItem value="week">Bu Hafta</SelectItem>
                <SelectItem value="month">Bu Ay</SelectItem>
                <SelectItem value="quarter">Bu Çeyrek</SelectItem>
                <SelectItem value="year">Bu Yıl</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="format" className="text-right">Format</Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Dosya formatı seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>İptal</Button>
          <Button type="submit" onClick={handleGenerate}>
            <Download className="h-4 w-4 mr-2" />
            Rapor Oluştur
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


