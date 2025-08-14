'use client'
import React, { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Edit, Trash2, Package, HardDrive, Calendar, DollarSign, User, MapPin } from "lucide-react"
import Link from "next/link"
import axios from "axios"
import { useParams } from 'next/navigation'
import { Input } from "@/components/ui/input"
import { toast } from 'react-toastify';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from 'next/navigation'
import PopupModal from "@/components/ui/popup"
import ViewHistoryModal from "@/components/ui/viewHistoryModel"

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
const status = [{
  id: '1',
  value: 'Active'
}, {
  id: '2',
  value: 'Maintanance'
}, {
  id: '3',
  value: 'destructive'
}]

export default function AssetDetailPage() {
  const [state, setState] = useState<any>({
    assettype: '', assetName: '', categoryid: '', description: '', purchaseDate: '', purchaseprice: '', vendorName: '', serialNumber: '', model: '', location: '', conditionid: '', assignedTo: '', warrantyStart: '', warrantyEnd: '', licenseType: '', tags: [], licenseKey: '', licenseExpiry: '', maxUsers: '', version: '', platform: '', status: '1', depreciationPeriod: ''
  })
  const [showHistory, setShowHistory] = useState(false);
   const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
    const [location,setLocation]=useState<any>([])
    const [showModel,setShowModal]=useState<boolean>(false)
  const [categories, setCategories] = useState<any>([])
  const [condition, setCondition] = useState<any>([])
  const [licenseType, setLicenseType] = useState<any>([])
  const [platForms, setPlatform] = useState<any>([])
  const { id } = useParams() as { id: string }
  const [assets, setAsset] = React.useState<any>({})
  const[lists,setLists]=useState<any>([])
  const [replacementObj,setReplacement]=useState<any>({})

  const baseUrl = 'http://localhost:4000/api';
  React.useEffect(() => {
    const getDetails = async () => {
      const result = await axios.get(`${baseUrl}/assetDetail/${id}`);
      setAsset(result?.data[0])
      console.log('ressss', result.data)
    }
    getDetails()
  }, [])
  const getassetsCount = async () => {
      try {
        const res = await axios.get(`${baseUrl}/countasset`)
        console.log('res>>>>>', res)
        if (res?.data?.length > 0) {
         const getLists = res?.data.filter((item: any) =>
  item.categoryName===assets.categoryName && item.name.toLowerCase().includes(assets.name.toLowerCase()) && item.id!==assets.id
);
        console.log('pprrrr',getLists)

          setLists([...getLists])
        }
      }
      catch (err) {
        console.log(err)
      }
    }
   
   const handleOptionSelect = (value: string) => {
    console.log('Selected:', value)
    setAsset((prev: any) => ({ ...prev, ['status']: value === 'Active' ? '1' : value === 'Maintanance' ? '2' : '3' }))
    if(value !== 'Active' && value !== 'Maintanance'){
 getassetsCount()
    }
  }
  const handleCategory = (value: string) => {
    console.log('SelectedCattttt:', value)
   setReplacement((prev: any) => ({ ...prev, ['newId']: value }))
  }
  const handleSave=async()=>{
    const newObj={id:assets.id,action:'Tracking',performedBy:'sunny',details:'Status Update '}
    try {
      const obj={...replacementObj,location:assets.location,assignedTo:assets.assignedTo,asset_type:'physical',id:assets.id}
      await axios.post(`${baseUrl}/replacement`, obj);
      const result = await axios.get(`${baseUrl}/assetDetail/${id}`);
      setAsset(result?.data[0])
       await axios.post(`${baseUrl}/savehistory`,newObj)
      setShowModal(false)

    }
    catch (error) {
      setCategories([])
    }
  }

  const handleChange = (key: string, value: string) => {
    setAsset((prev: any) => ({ ...prev, [key]: value }))
  }
  console.log('paramss', assets)
  const getCategories = async () => {
    try {
      const result = await axios.post(`${baseUrl}/categories`, { assetValue: assets.asset_type });
      setCategories(result?.data || [])
    }
    catch (error) {
      setCategories([])
    }
  }
   const getLocations = async () => {
    try {
      const result = await axios.get(`${baseUrl}/locations`);
      console.log(result.data, 'datatattatsss')
      setLocation(result?.data || [])
    }
    catch (error) {
      setLocation([])
    }
  }
  const getLicenseType = async () => {
    try {
      const result = await axios.get(`${baseUrl}/licensetype`);
      console.log(result.data, 'datatattatsss')
      setLicenseType(result?.data || [])
    }
    catch (error) {
      setLicenseType([])
    }
  }
  const getConditions = async () => {
    try {
      const result = await axios.get(`${baseUrl}/conditions`);
      console.log(result.data, 'datatattatsss')
      setCondition(result?.data || [])
    }
    catch (error) {
      setCondition([])
    }
  }
  useEffect(() => {
    getCategories()
    getLocations()
    if (assets.asset_type === 'physical') {
       getConditions()
    }
    else {
      // getPlatform()
      getLicenseType()
    }

  }, [assets.asset_type])
  const asset = mockAsset // In real app: fetch asset by params.id
  const handleSubmit = async () => {
    const categoryName=categories?.filter((item:any)=>item.name===assets.categoryName)
    let assetObj={...assets,category_id:categoryName[0].id,updatedBy:'sunny',updatedAt:new Date().toISOString().slice(0, 19).replace('T', ' '),vendor:assets.vendor_name}
    if(assets.asset_type==='digital'){
 const licenseTypeid=licenseType?.filter((item:any)=>item.name===assets.licenseType)
     assetObj={...assetObj,licenseType:licenseTypeid[0].id,}
    }
    else{
      const conditionid=condition?.filter((item:any)=>item.name===assets.conditionName)
      assetObj={...assetObj,conditionid:conditionid[0].id,model:assets.model,serialNumber:assets.serialNumber}
    }
   
    const newObj={id:assets.id,action:'Tracking',performedBy:'sunny',details:'Location and Assignment change '}
    try{
       await axios.post(`${baseUrl}/editAssets`,{assetObj,id:assetObj.id})
       await axios.post(`${baseUrl}/savehistory`,newObj)
       toast.success('data saved successfully')
    }
    catch(error:any){
      toast.error(error)
    }
  }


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
                {isEditing ? (
                  <Input
                    value={assets.asset_name || ''}
                    onChange={(e) => handleChange('asset_name', e.target.value)}
                    className="text-2xl font-bold"
                  />
                ) : (
                  <h1 className="text-2xl font-bold">{assets.asset_name}</h1>
                )}
                <p className="text-muted-foreground">{assets.description}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleSubmit}>Update Asset</Button>
              <Button variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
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
                    <Select onValueChange={(value) => setAsset((prev: any) => ({ ...prev, ['categoryName']: value }))} value={assets.categoryName || ''}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.length > 0 && categories.map((item: any) => <SelectItem key={item.id} value={item.name}>{item?.name}</SelectItem>)}

                      </SelectContent>
                    </Select>

                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                    <Select onValueChange={(value) => setAsset((prev: any) => ({ ...prev, ['status']: value === 'Active' ? '1' : value === 'Maintanance' ? '2' : '3' }))} value={assets.status === '1' ? 'Active' : assets.status === '2' ? 'Maintanance' : 'destructive'}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent>
                        {status.length > 0 && status.map((item: any) => <SelectItem key={item.id} value={item.value}>{item?.value}</SelectItem>)}

                      </SelectContent>
                    </Select>
                  </div>

                </div>

                <Separator />

                {assets.asset_type === "physical" ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Serial Number</p>
                        <Input
                    value={assets.serialNumber || ''}
                    onChange={(e) => handleChange('serialNumber', e.target.value)}
                    className="text-2xl font-bold"
                  />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Model</p>
                         <Input
                    value={assets.model || ''}
                    onChange={(e) => handleChange('model', e.target.value)}
                    className="text-2xl font-bold"
                  />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Condition</p>
                  <Select onValueChange={(value) => setAsset((prev: any) => ({ ...prev, ['conditionName']: value }))} value={assets?.conditionName}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Condition" />
                        </SelectTrigger>
                        <SelectContent>
                          {condition.length > 0 && condition.map((item: any) => <SelectItem key={item?.id} value={item?.name}>{item?.name}</SelectItem>)}

                        </SelectContent>
                      </Select>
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
                ) : <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">License Type</p>
                      <Select onValueChange={(value) => setAsset((prev: any) => ({ ...prev, ['licenseType']: value }))} value={assets?.licenseType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          {licenseType.length > 0 && licenseType.map((item: any) => <SelectItem key={item?.id} value={item?.name}>{item?.name}</SelectItem>)}

                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">License Key</p>
                      <Input
                        value={assets.licenseKey || ''}
                        onChange={(e) => handleChange('licenseKey', e.target.value)}
                        className="text-2xl font-bold"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">License Expiry</p>
                      <p className="mt-1 capitalize">{new Date(assets?.licenseExpiry).toLocaleDateString()}</p>

                    </div>
                    <div >
                      <p className="text-sm font-medium text-muted-foreground">Max Users</p>
                      <Input
                        value={assets.maxUsers || ''}
                        onChange={(e) => handleChange('maxUsers', e.target.value)}
                        className="text-2xl font-bold"
                      />
                    </div>
                    <div >
                      <p className="text-sm font-medium text-muted-foreground">Version</p>
                      <Input
                        value={assets.version || ''}
                        onChange={(e) => handleChange('version', e.target.value)}
                        className="text-2xl font-bold"
                      />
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
                    {assets?.tags?.split(',')?.map((tag: string) => (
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
                    <Input
                        value={`$ ${Number(assets.purchasePrice).toLocaleString('en-US')}` || ''}
                        onChange={(e) => handleChange('purchasePrice', e.target.value)}
                        className="text-2xl font-bold"
                      />
                  </div>
                  {assets.asset_type === 'physical' && <> <div>
                    <p className="text-sm font-medium text-muted-foreground">Current Value</p>
                    <p className="text-2xl font-bold">${Number(assets?.currentValue).toLocaleString('en-US')}</p>
                  </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Depreciation</p>
                      <p className="text-lg font-medium text-red-600">
                        -${(assets?.purchasePrice - assets?.currentValue).toLocaleString('en-US')}
                      </p>
                    </div></>}
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Vendor</p>
                    <Input
                        value={assets.vendor_name || ''}
                        onChange={(e) => handleChange('vendor_name', e.target.value)}
                        className="text-2xl font-bold"
                      />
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
                  <p className="text-sm font-medium text-muted-foreground">Assigned To</p>
                    <Input
                        value={assets.assignedTo || ''}
                        onChange={(e) => handleChange('assignedTo', e.target.value)}
                        className="text-2xl font-bold"
                      />
                      <p className="text-sm font-medium text-muted-foreground">Location</p>
                     <Select onValueChange={(value) => setAsset((prev: any) => ({ ...prev, ['location']: value }))} value={assets?.location}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Selections" />
                        </SelectTrigger>
                        <SelectContent>
                          {location.length > 0 && location.map((item: any) => <SelectItem key={item?.id} value={item?.name}>{item?.name}</SelectItem>)}

                        </SelectContent>
                      </Select>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={handleSubmit}>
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
                <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={()=>setShowModal(true)}>
                  Update Status
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Generate Report
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={()=>setShowHistory(true)}>
                  View History
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
        <PopupModal
        show={showModel}
        title="Status Update"
        body="Please choose an Status from the dropdown."
        options={['Active','Non Usable','Maintanance']}
        categories={lists}
        onClose={() => setShowModal(false)}
        onSave={handleSave}
        onSelectChange={handleOptionSelect}
        onCategoryChange={handleCategory}
      />
       <ViewHistoryModal
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        assetId={assets.id}
      />
    </div>
  )
}
