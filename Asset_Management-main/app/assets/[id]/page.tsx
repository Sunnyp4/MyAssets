'use client'
import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Edit, Trash2, Package, HardDrive, Calendar, DollarSign, User, MapPin } from "lucide-react"
import Link from "next/link"
import axios from "axios"
import { useParams } from 'next/navigation'

// Mock data - in real app, this would be fetched based on the ID
const mockAsset = {
  id: "1",
  name: 'MacBook Pro 16"',
  type: "physical" as const,
  description: "High-performance laptop for development team",
  category: "Computers",
  status: "active" as const,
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
  condition: "excellent" as const,
}

export default function AssetDetailPage() {
     const { id } = useParams() as { id: string }
     const [assets,setAsset]=React.useState<any>({})
    
  const baseUrl = 'http://localhost:4000/api';
   React.useEffect(()=>{
     const getDetails=async()=>{
        const result = await axios.get(`${baseUrl}/assetDetail/${id}`);
        setAsset(result?.data[0])
        console.log('ressss',result.data)
     }
     getDetails()
   },[])
   console.log('paramss',assets?.tags?.split(','))
  const asset = mockAsset // In real app: fetch asset by params.id

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/assets">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Assets
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{assets.asset_name}</h1>
                <p className="text-muted-foreground">{assets.description}</p>
              </div>
            </div>
            {/* <div className="flex space-x-2">
              <Button variant="outline" asChild>
                <Link href={`/assets/${asset.id}/edit`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Link>
              </Button>
              <Button variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div> */}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {assets.asset_type === "physical" ? (
                    <Package className="h-5 w-5 mr-2" />
                  ) : (
                    <HardDrive className="h-5 w-5 mr-2" />
                  )}
                  Asset Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Type</p>
                    <Badge variant="outline" className="mt-1">
                      {assets.asset_type}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Category</p>
                    <p className="mt-1">{assets.categoryName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                    <Badge
                    style={{backgroundColor:assets.status === '1'?'green':assets.status === "2"?'yellow':'red',color:'black'}}
                      variant={
                        assets.status === "1"
                          ? "default"
                          : assets.status === "Maintanance"
                            ? "secondary"
                            : "destructive"
                      }
                      className="mt-1"
                    >
                     {assets.status==='1'?'Active':assets.status==='2'?'Maintanance':'destructive'}
                    </Badge>
                  </div>
                 
                </div>

                <Separator />

                {assets.asset_type === "physical" ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Serial Number</p>
                        <p className="mt-1 font-mono text-sm">{assets?.serialNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Model</p>
                        <p className="mt-1">{asset?.model}</p>
                      </div>
                       <div>
                    <p className="text-sm font-medium text-muted-foreground">Condition</p>
                    <p className="mt-1 capitalize">{assets?.conditionName}</p>
                  </div>
                      <div className="col-span-2">
                        <p className="text-sm font-medium text-muted-foreground">Location</p>
                        <p className="mt-1 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {assets?.location}
                        </p>
                      </div>
                    </div>
                    <Separator />
                  </>
                ):<>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">License Type</p>
                        <p className="mt-1 font-mono text-sm">{assets?.licenseType}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">License Key</p>
                        <p className="mt-1">{assets?.licenseKey}</p>
                      </div>
                       <div>
                    <p className="text-sm font-medium text-muted-foreground">License Expiry</p>
                    <p className="mt-1 capitalize">{new Date(assets?.licenseExpiry).toLocaleDateString()}</p>
                  </div>
                      <div >
                        <p className="text-sm font-medium text-muted-foreground">Max Users</p>
                        <p className="mt-1 font-mono text-sm">{assets?.maxUsers}</p>
                      </div>
                      <div >
                        <p className="text-sm font-medium text-muted-foreground">Version</p>
                        <p className="mt-1 font-mono text-sm">{assets?.version}</p>
                      </div>
                      <div >
                        <p className="text-sm font-medium text-muted-foreground">Platform</p>
                        <p className="mt-1 font-mono text-sm">{assets?.platform}</p>
                      </div>
                    </div>
                    <Separator />
                  </>}

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {assets?.tags?.split(',')?.map((tag:string) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Financial Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Purchase Price</p>
                    <p className="text-2xl font-bold text-green-600">${assets?.purchasePrice}</p>
                  </div>
                 {assets.asset_type==='physical' && <> <div>
                    <p className="text-sm font-medium text-muted-foreground">Current Value</p>
                    <p className="text-2xl font-bold">${assets?.currentValue?.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Depreciation</p>
                    <p className="text-lg font-medium text-red-600">
                      -${(assets?.purchasePrice - assets?.currentValue).toLocaleString()}
                    </p>
                  </div></>}
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Vendor</p>
                    <p className="text-lg">{assets?.vendor_name}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assignment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Assigned To</p>
                    <p className="mt-1">{assets?.assignedTo || "Unassigned"}</p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Change Assignment
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Important Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Important Dates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Purchase Date</p>
                  <p className="mt-1">{new Date(assets?.purchase_date).toLocaleDateString()}</p>
                </div>
                {assets.asset_type === "physical" && (
                  <><div>
                    <p className="text-sm font-medium text-muted-foreground">Warranty start</p>
                    <p className="mt-1">{new Date(assets?.warrantyStart).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Warranty End</p>
                    <p className="mt-1">{new Date(assets?.warrantyEnd).toLocaleDateString()}</p>
                  </div></>
                )}
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                  <p className="mt-1">{new Date(assets?.updated_at).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Schedule Maintenance
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Update Status
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Generate Report
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View History
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
