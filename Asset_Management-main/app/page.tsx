'use client'

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Package, HardDrive, AlertTriangle, TrendingUp } from "lucide-react"
import Link from "next/link"
import { AssetChart } from "@/components/asset-chart"
import { RecentAssets } from "@/components/recent-assets"
import axios from "axios"

export default function Dashboard() {
  const [state, setState] = React.useState<any>([])
  const [currency, setCurrency] = React.useState<'USD' | 'INR'>('USD')

  const baseUrl = 'http://localhost:4000/api'

  React.useEffect(() => {
    const getAssetsCount = async () => {
      try {
        const res = await axios.get(`${baseUrl}/countasset`)
        if (res?.data?.length > 0) {
          setState(res.data)
        }
      } catch (err) {
        console.error(err)
      }
    }
    getAssetsCount()
  }, [])

  const formatCurrency = (value: number) => {
    const conversionRate = 83.5 // Example: 1 USD = ₹83.5
    const converted = currency === 'USD' ? value : value * conversionRate
    const symbol = currency === 'USD' ? '$' : '₹'
    return `${symbol}${(converted / 1_000_000).toFixed(2)}M`
  }
  const licenseExpiryCount=React.useMemo(()=>{
    let count=0;
    for(let val of state){
      console.log('vallllll',val.licenseExpiry)
      if(val.type==='digital' && new Date(val.licenseExpiry)< new Date()){
        count++;
      }
    }
    return count

  },[state])
  console.log('state>>>>>>>>',state)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Asset Management System</h1>
              <p className="text-muted-foreground">Manage your digital and physical assets</p>
            </div>

            <div className="flex items-center gap-4">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as 'USD' | 'INR')}
                className="border rounded px-2 py-1 text-sm"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
              </select>

              <Button asChild>
                <Link href="/assets/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Asset
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{state.length || 0}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Physical Assets</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {state.filter((item: any) => item.type === 'physical').length || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                {((state.filter((item: any) => item.type === 'physical').length / state.length) * 100 || 0).toFixed(1)}% of total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Digital Assets</CardTitle>
              <HardDrive className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {state.filter((item: any) => item.type === 'digital').length || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                {((state.filter((item: any) => item.type === 'digital').length / state.length) * 100 || 0).toFixed(1)}% of total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(
                  state.reduce((sum: any, curr: any) => sum + parseFloat(curr.purchasePrice || 0), 0)
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8.2%</span> from last quarter
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center text-orange-800">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Maintenance Due
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800 mb-2">{state.filter((item:any)=>item.status==='2').length}</div>
              <p className="text-sm text-orange-700">Assets require maintenance attention</p>
              <Button variant="outline" size="sm" className="mt-3 bg-transparent" asChild>
                <Link href="/maintenance">View Details</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center text-red-800">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Expiring Licenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800 mb-2">{licenseExpiryCount}</div>
              <p className="text-sm text-red-700">Digital licenses expiring within 30 days</p>
              <Button variant="outline" size="sm" className="mt-3 bg-transparent" asChild>
                <Link href="/licenses">Renew Licenses</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Recent Assets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AssetChart />
          <RecentAssets recentAssets={state.slice(0,5)} />
        </div>
      </div>
    </div>
  )
}
