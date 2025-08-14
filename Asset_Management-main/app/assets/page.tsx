"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Package, HardDrive, Eye, Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import type { Asset } from "@/types/asset"
import React from "react"
import axios from "axios"

// Mock data
const mockAssets: Asset[] = [
  {
    id: "1",
    name: 'MacBook Pro 16"',
    type: "physical",
    description: "High-performance laptop for development",
    category: "Computers",
    status: "active",
    purchaseDate: "2023-06-15",
    purchasePrice: 2499,
    currentValue: 2000,
    vendor: "Apple Inc.",
    warrantyExpiry: "2026-06-15",
    assignedTo: "John Doe",
    tags: ["laptop", "development", "apple"],
    createdAt: "2023-06-15T10:00:00Z",
    updatedAt: "2024-01-15T14:30:00Z",
    serialNumber: "C02XJ0AAJGH5",
    model: "MacBook Pro",
    location: "Office Floor 2, Desk 15",
    condition: "excellent",
  },
  {
    id: "2",
    name: "Adobe Creative Suite",
    type: "digital",
    description: "Creative software suite for design team",
    category: "Software",
    status: "active",
    purchaseDate: "2023-01-01",
    purchasePrice: 599,
    currentValue: 599,
    vendor: "Adobe Systems",
    assignedTo: "Design Team",
    tags: ["design", "creative", "subscription"],
    createdAt: "2023-01-01T09:00:00Z",
    updatedAt: "2024-01-10T11:20:00Z",
    licenseType: "subscription",
    licenseExpiry: "2024-12-31",
    maxUsers: 10,
    currentUsers: 8,
    version: "2024",
    platform: ["Windows", "macOS"],
  },
]

export default function AssetsPage() {
  const baseUrl = 'http://localhost:4000/api';
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [assets, setAssests] = useState<any>([])
  React.useEffect(() => {
    const getassetsCount = async () => {
      try {
        const res = await axios.get(`${baseUrl}/countasset`)
        console.log('res>>>>>', res)
        if (res?.data?.length > 0) {

          setAssests([...res?.data])
        }
      }
      catch (err) {
        console.log(err)
      }
    }
    getassetsCount()
  }, [])

  const filteredAssets = assets.filter((asset: { name: string; categoryName: string; status: string; type: string }) => {
    console.log('asset>>>',asset)
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.categoryName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || asset.status === (statusFilter==='active'?'1':statusFilter==='maintenance'?'2':'3')
    const matchesType = typeFilter === "all" || asset.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })
  console.log(assets, 'sunny','statusFilter',statusFilter)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Assets</h1>
              <p className="text-muted-foreground">Manage all your digital and physical assets</p>
            </div>
            <Button asChild>
              <Link href="/assets/new">
                <Plus className="h-4 w-4 mr-2" />
                Add Asset
              </Link>
            </Button>
            <Button asChild>
              <Link href="/assestsbarcodes">
                All Bracodes
              </Link>
            </Button>
            <Button asChild>
              <Link href="/barcodesTracking">
                Tracking
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Asset Inventory</CardTitle>
            <CardDescription>View and manage all assets in your organization</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={(value)=>setTypeFilter(value)}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Asset Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="physical">Physical</SelectItem>
                  <SelectItem value="digital">Digital</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={(value)=>setStatusFilter(value)}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                  <SelectItem value="disposed">Disposed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Assets Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asset</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>

                    <TableHead>Assigned To</TableHead>
                    <TableHead>Purchase Price</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAssets.map((asset: any) => (
                    <TableRow key={asset.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            {asset.type === "physical" ? (
                              <Package className="h-4 w-4" />
                            ) : (
                              <HardDrive className="h-4 w-4" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{asset.name}</p>
                            <p className="text-sm text-muted-foreground">{asset.description}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{asset.type === 'physical' ? 'Physical' : 'Digital'}</Badge>
                      </TableCell>
                      <TableCell>{asset.categoryName}</TableCell>
                      
                      <TableCell>{asset.assignedTo || "Unassigned"}</TableCell>
                      <TableCell>${asset.purchasePrice || 'NA'}</TableCell>
                      <TableCell>${asset.currentValue || 'NA'}</TableCell>
                      <TableCell>
                        <Badge
                        style={{backgroundColor:asset.status === '1'?'green':asset.status === "2"?'yellow':'red'}}
                          variant={
                            asset.status === "1"
                              ? "default"
                              : asset.status === "2"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {asset.status === '1' ? 'Active' : asset.status === '2' ? 'Maintanance' : 'Destructive'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/assets/${asset.id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/assets/${asset.id}/edit`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredAssets.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No assets found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
