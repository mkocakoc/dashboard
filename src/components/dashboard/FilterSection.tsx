"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Calendar, Filter, Download, Activity, X } from "lucide-react"

interface FilterSectionProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  selectedDateRange: string
  setSelectedDateRange: (range: string) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  selectedStatus: string
  setSelectedStatus: (status: string) => void
}

const FilterSection: React.FC<FilterSectionProps> = ({
  searchQuery,
  setSearchQuery,
  selectedDateRange,
  setSelectedDateRange,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus
}) => {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)

  const clearAllFilters = () => {
    setSelectedCategory('all')
    setSelectedStatus('all')
    setSearchQuery('')
    setSelectedDateRange('month')
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Hoş geldin! 👋
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            İşte bugünkü performansınızın özeti
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          
          {/* Date Range Selector */}
          <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
            <SelectTrigger className="w-32">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Bugün</SelectItem>
              <SelectItem value="week">Bu Hafta</SelectItem>
              <SelectItem value="month">Bu Ay</SelectItem>
              <SelectItem value="quarter">Bu Çeyrek</SelectItem>
              <SelectItem value="year">Bu Yıl</SelectItem>
              <SelectItem value="custom">Özel Tarih</SelectItem>
            </SelectContent>
          </Select>

          {/* Advanced Filter Modal */}
          <Dialog open={isFilterModalOpen} onOpenChange={setIsFilterModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="relative">
                <Filter className="h-4 w-4 mr-2" />
                Filtrele
                {(selectedCategory !== 'all' || selectedStatus !== 'all') && (
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 rounded-full"></div>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Gelişmiş Filtreler
                </DialogTitle>
                <DialogDescription>
                  Dashboard verilerini filtrelemek için seçenekleri belirleyin
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                {/* Category Filter */}
                <div className="space-y-2">
                  <Label htmlFor="category">Kategori</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Kategori seçin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tüm Kategoriler</SelectItem>
                      <SelectItem value="elektronik">Elektronik</SelectItem>
                      <SelectItem value="bilgisayar">Bilgisayar</SelectItem>
                      <SelectItem value="aksesuar">Aksesuar</SelectItem>
                      <SelectItem value="mobil">Mobil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Status Filter */}
                <div className="space-y-2">
                  <Label htmlFor="status">Durum</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Durum seçin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tüm Durumlar</SelectItem>
                      <SelectItem value="active">Aktif</SelectItem>
                      <SelectItem value="pending">Beklemede</SelectItem>
                      <SelectItem value="completed">Tamamlandı</SelectItem>
                      <SelectItem value="cancelled">İptal Edildi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div className="space-y-2">
                  <Label>Fiyat Aralığı</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="minPrice" className="text-sm text-gray-500">Min</Label>
                      <Input
                        id="minPrice"
                        type="number"
                        placeholder="₺0"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxPrice" className="text-sm text-gray-500">Max</Label>
                      <Input
                        id="maxPrice"
                        type="number"
                        placeholder="₺10000"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Filters */}
                <div className="space-y-2">
                  <Label>Hızlı Filtreler</Label>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                      En Çok Satan
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                      Yeni Ürünler
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                      Stokta Az
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                      İndirimli
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                      Premium
                    </Badge>
                  </div>
                </div>

                {/* Sort Options */}
                <div className="space-y-2">
                  <Label htmlFor="sortBy">Sıralama</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sırala" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="name">İsme Göre</SelectItem>
                        <SelectItem value="price">Fiyata Göre</SelectItem>
                        <SelectItem value="date">Tarihe Göre</SelectItem>
                        <SelectItem value="popularity">Popülerliğe Göre</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Yön" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asc">Artan</SelectItem>
                        <SelectItem value="desc">Azalan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter className="flex justify-between">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={clearAllFilters}
                >
                  <X className="h-4 w-4 mr-2" />
                  Temizle
                </Button>
                <div className="space-x-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsFilterModalOpen(false)}
                  >
                    İptal
                  </Button>
                  <Button 
                    onClick={() => {
                      console.log('Filtreler uygulanıyor:', {
                        dateRange: selectedDateRange,
                        category: selectedCategory,
                        status: selectedStatus,
                        search: searchQuery
                      })
                      setIsFilterModalOpen(false)
                    }}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filtreleri Uygula
                  </Button>
                </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Export Button */}
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Dışa Aktar
          </Button>

          {/* Active Filters Display */}
          {(selectedCategory !== 'all' || selectedStatus !== 'all' || searchQuery) && (
            <div className="flex items-center space-x-2 pl-2 border-l">
              <span className="text-sm text-gray-500">Aktif filtreler:</span>
              {searchQuery && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  "{searchQuery}"
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                </Badge>
              )}
              {selectedCategory !== 'all' && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {selectedCategory}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedCategory('all')} />
                </Badge>
              )}
              {selectedStatus !== 'all' && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {selectedStatus}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedStatus('all')} />
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Filter Summary */}
      {(selectedCategory !== 'all' || selectedStatus !== 'all' || searchQuery || selectedDateRange !== 'month') && (
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Filtreler aktif - Sonuçlar filtrelenmiş görünümde
              </span>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-blue-600 hover:text-blue-800"
              onClick={clearAllFilters}
            >
              Tüm filtreleri temizle
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default FilterSection
