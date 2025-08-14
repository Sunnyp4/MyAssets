"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { X, ArrowLeft } from "lucide-react"
import Link from "next/link"
import axios from "axios"
import { platform } from "os"
import { toast } from 'react-toastify';
const depreciationValues=[{
  id:1,
  value:'1'
},{
  id:2,
  value:'2'
},{
  id:3,
  value:'3'
},{
  id:4,
  value:'4'
},{
  id:5,
  value:'5'
}]

export default function NewAssetPage() {
  const [assetType, setAssetType] = useState<"Physical" | "Digital">("Physical")
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")
  const [categories, setCategories] = useState<any>([])
  const [condition, setCondition] = useState<any>([])
  const [licenseType, setLicenseType] = useState<any>([])
  const[platForms,setPlatform]=useState<any>([])
  const [location,setLocation]=useState<any>([])
  const [state, setState] = useState<any>({
    assettype: assetType, assetName: '', categoryid: '', description: '', purchaseDate: '', purchaseprice: '', vendorName: '', serialNumber: '', model: '', location: '', conditionid: '',assignedTo: '',warrantyStart: '',warrantyEnd: '',licenseType:'',tags:[],licenseKey:'',licenseExpiry:'',maxUsers:'',version:'',platform:'',status:'1',depreciationPeriod:''
  })

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setState({...state,tags:[...tags, newTag.trim()]})
      setNewTag("")
    }
  }
  const baseUrl = 'http://localhost:4000/api';

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }
  const getCategories = async () => {
    try {
      const result = await axios.post(`${baseUrl}/categories`, { assetValue: assetType });
      setCategories(result?.data || [])
    }
    catch (error) {
      setCategories([])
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
  const getPlatform = async () => {
    try {
      const result = await axios.get(`${baseUrl}/platform`);
      console.log(result.data, 'datatattatsss')
      setPlatform(result?.data || [])
    }
    catch (error) {
      setPlatform([])
    }
  }
  useEffect(() => {
    getCategories()
    getLocations()
    if (assetType === 'Physical') {
      getConditions()
    }
    else {
      getPlatform()
      getLicenseType()
    }

  }, [assetType])
  const calculateCurrentValue=()=>{
     const AnnualDepreciation = Math.floor(state.purchaseprice / parseFloat(state.depreciationPeriod))
     const purchaseDate = new Date(state.purchaseDate);
  const today = new Date();

  let yearsPassed = today.getFullYear() - purchaseDate.getFullYear();


  // Adjust if the current date is before the purchase month/day
  if (
    today.getMonth() < purchaseDate.getMonth() ||
    (today.getMonth() === purchaseDate.getMonth() && today.getDate() < purchaseDate.getDate())
  ) {
    yearsPassed--;
  }
  console.log('yearsPassed', typeof yearsPassed,typeof state.purchaseprice,typeof AnnualDepreciation,'AnnualDepreciation',AnnualDepreciation);
const depreciationValue = AnnualDepreciation * yearsPassed;
const currentValue = Math.max(state.purchaseprice - depreciationValue, 0);
return currentValue
  }
  const handleSubmit=async()=>{
    const endPoint=assetType === 'Physical'?'/savePhyAssets':'/saveDigAssets'
    let newSate={...state,assettype:assetType,createdAt:new Date().toISOString().slice(0, 19).replace('T', ' '),updatedAt:new Date().toISOString().slice(0, 19).replace('T', ' '),createdBy:'sunny',updatedBy:'sunny',status:'1'}
    try{
if(assetType==='Physical'){
      newSate={...newSate,currentValue:calculateCurrentValue()}
    }
      await axios.post(`${baseUrl}${endPoint}`,newSate)
      toast.success('Data saved Sucessfully')
    }
    catch(error:any){
     toast.error(error)
    }
  }

console.log('sateteee',state,'atgss',tags)
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/assets">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Assets
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Add New Asset</h1>
              <p className="text-muted-foreground">Create a new digital or physical asset record</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Asset Information</CardTitle>
              <CardDescription>Fill in the details for your new asset</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={(e)=>e.preventDefault()}>
                {/* Asset Type Selection */}
                <div className="space-y-2">
                  <Label>Asset Type</Label>
                  <Tabs value={assetType} onValueChange={(value) => setAssetType(value as "Physical" | "Digital")}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="Physical">Physical Asset</TabsTrigger>
                      <TabsTrigger value="Digital">Digital Asset</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Asset Name *</Label>
                    <Input id="name" placeholder="Enter asset name" required  onChange={(e) => setState((prev: any) => ({ ...prev, assetName: e.target.value }))}/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select onValueChange={(value) => setState((prev: any) => ({ ...prev, categoryid: Number(value) }))} value={state?.categoryid}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.length > 0 && categories.map((item: any) => <SelectItem key={item.id} value={item.id}>{item?.name}</SelectItem>)}

                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Enter asset description" onChange={(e)=>setState({...state,description:e.target.value})}/>
                </div>

                {/* Financial Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="purchaseDate">Purchase Date *</Label>
                    <Input id="purchaseDate" type="date" required onChange={(e)=>setState({...state,purchaseDate:e.target.value})}/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="purchasePrice">Purchase Price *</Label>
                    <Input id="purchasePrice" type="number" placeholder="0.00" required onChange={(e)=>setState({...state,purchaseprice:Number(e.target.value)})}/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor *</Label>
                    <Input id="vendor" placeholder="Vendor name" required onChange={(e)=>setState({...state,vendorName:e.target.value})} />
                  </div>
                  {assetType==='Physical' && <><div className="space-y-2">
                    <Label htmlFor="warrantyExpiry">Warranty Start Date</Label>
                    <Input id="warrantyExpiry" type="date" onChange={(e) => setState({ ...state, warrantyStart: e.target.value })} />
                  </div><div className="space-y-2">
                      <Label htmlFor="warrantyExpiry">Warranty End Date</Label>
                      <Input id="warrantyExpiry" type="date" onChange={(e) => setState({ ...state, warrantyEnd: e.target.value })} />
                    </div><div className="space-y-2">
                    <Label htmlFor="assignedTo">Depreciation Period(in Years)</Label>
                   <Select onValueChange={(value) => setState((prev: any) => ({ ...prev, depreciationPeriod: value }))} value={state?.depreciationPeriod}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Depreciation Period" />
                      </SelectTrigger>
                      <SelectContent>
                        {depreciationValues.length > 0 && depreciationValues.map((item: any) => <SelectItem key={item.id} value={item.value}>{item?.value}</SelectItem>)}

                      </SelectContent>
                    </Select>
                  </div></>}
                </div>

                {/* Type-specific fields */}
                {assetType === "Physical" ? (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Physical Asset Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="serialNumber">Serial Number</Label>
                        <Input id="serialNumber" placeholder="Enter serial number" onChange={(e)=>setState({...state,serialNumber:Number(e.target.value)})}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="model">Model</Label>
                        <Input id="model" placeholder="Enter model" onChange={(e)=>setState({...state,model:e.target.value})}/>
                      </div>
                       <div className="space-y-2">
                              <Label htmlFor="AssignedTo">Assigned To</Label>
                      <Input id="AssignedTo" placeholder="Enter Assigned To.." type="text" onChange={(e) => setState({ ...state, assignedTo: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location *</Label>
                        <Select  onValueChange={(value) => setState((prev: any) => ({ ...prev, location: value }))} value={state?.name}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Location" />
                          </SelectTrigger>
                          <SelectContent>
                            {location.length > 0 && location.map((item: any) => <SelectItem key={item?.id} value={item?.name}>{item?.name}</SelectItem>)}

                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="condition">Condition</Label>
                        <Select onValueChange={(value) => setState((prev: any) => ({ ...prev, conditionid: Number(value) }))} value={state?.conditionid}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select condition" />
                          </SelectTrigger>
                          <SelectContent>
                            {condition.length > 0 && condition.map((item: any) => <SelectItem key={item?.id} value={item?.id}>{item?.name}</SelectItem>)}

                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Digital Asset Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="licenseType">License Type</Label>
                        <Select onValueChange={(value) => setState((prev: any) => ({ ...prev, licenseType: Number(value) }))} value={state?.licenseType}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select license type" />
                          </SelectTrigger>
                          <SelectContent>
                            {licenseType.length > 0 && licenseType.map((item: any) => <SelectItem key={item?.id} value={item?.id}>{item?.name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="licenseKey">License Key</Label>
                        <Input id="licenseKey" placeholder="Enter license key" onChange={(e)=>setState({...state,licenseKey:e.target.value})}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="licenseExpiry">License Expiry</Label>
                        <Input id="licenseExpiry" type="date" onChange={(e)=>setState({...state,licenseExpiry:e.target.value})}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="maxUsers">Max Users</Label>
                        <Input id="maxUsers" type="number" placeholder="Enter max users" onChange={(e)=>setState({...state,maxUsers:Number(e.target.value)})}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="version">Version</Label>
                        <Input id="version" placeholder="Enter version" onChange={(e)=>setState({...state,version:e.target.value})} />
                      </div>
                      <div className="space-y-2">
                              <Label htmlFor="AssignedTo">Assigned To</Label>
                      <Input id="AssignedTo" placeholder="Enter Assigned To.." type="text" onChange={(e) => setState({ ...state, assignedTo: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location *</Label>
                        <Select  onValueChange={(value) => setState((prev: any) => ({ ...prev, location: value }))} value={state?.name}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Location" />
                          </SelectTrigger>
                          <SelectContent>
                            {location.length > 0 && location.map((item: any) => <SelectItem key={item?.id} value={item?.name}>{item?.name}</SelectItem>)}

                          </SelectContent>
                           </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="platform">Platform</Label>
                        <Select onValueChange={(value) => setState((prev: any) => ({ ...prev, platform: value }))} value={state?.platForm}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select platform" />
                          </SelectTrigger>
                          <SelectContent>
                            {platForms.length > 0 && platForms.map((item: any) => <SelectItem key={item?.id} value={item?.name}>{item?.name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        
                       
                      </div>
                    </div>
                  </div>
                )}

                
                <div className="space-y-2">
                  <Label>Tags</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                        {tag}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="Add a tag"
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    />
                    <Button type="button" variant="outline" onClick={addTag}>
                      Add Tag
                    </Button>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6">
                  <Button variant="outline" asChild>
                    <Link href="/assets">Cancel</Link>
                  </Button>
                  <Button onClick={handleSubmit}>Create Asset</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
function typeOf(yearsPassed: number): any {
  throw new Error("Function not implemented.")
}

