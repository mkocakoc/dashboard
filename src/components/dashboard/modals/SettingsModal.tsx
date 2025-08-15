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
import { Save } from "lucide-react"

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const handleSave = () => {
    console.log('Ayarlar kaydedildi')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Dashboard Ayarları</DialogTitle>
          <DialogDescription>Dashboard tercihlerinizi düzenleyin.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label>Bildirimler</Label>
            <div className="flex items-center justify-between">
              <span className="text-sm">E-posta bildirimleri</span>
              <Button variant="outline" size="sm">Açık</Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Push bildirimler</span>
              <Button variant="outline" size="sm">Kapalı</Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Görünüm</Label>
            <div className="flex items-center justify-between">
              <span className="text-sm">Tema</span>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Açık" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Açık</SelectItem>
                  <SelectItem value="dark">Koyu</SelectItem>
                  <SelectItem value="system">Sistem</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Dil</span>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Türkçe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tr">Türkçe</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Dashboard</Label>
            <div className="flex items-center justify-between">
              <span className="text-sm">Otomatik yenileme</span>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="5 dk" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 dakika</SelectItem>
                  <SelectItem value="5">5 dakika</SelectItem>
                  <SelectItem value="15">15 dakika</SelectItem>
                  <SelectItem value="off">Kapalı</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>İptal</Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Kaydet
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


