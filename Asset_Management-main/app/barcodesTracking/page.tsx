'use client'

import { useEffect, useRef, useState } from 'react'
import JsBarcode from 'jsbarcode'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import './barcodes.css'
import axios from 'axios'
import React from 'react'
import { toast } from 'react-toastify';
import { Button } from '@/components/ui/button'
import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'

// Replace this with your actual asset type
type Asset = {
  _id: string
  name: string
}

const BarcodeCard = ({ asset, setAssests}: { asset: any ,setAssests:any}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (canvasRef.current) {
      JsBarcode(canvasRef.current, asset.id, {
        format: 'CODE128',
        lineColor: '#000',
        width: 2,
        height: 50,
        displayValue: true,
        text: asset.name,
      })
    }
  }, [asset])
  const handleValidate=async()=>{
    const baseUrl = 'http://localhost:4000/api';
    const body={
        barcodeId:asset.id,
        validatedBy:'sunny',
        validatedAt:new Date().toISOString().slice(0, 19).replace('T', ' ')

    }
     try{
        await axios.post(`${baseUrl}/validatebarcode`,body)
          toast.success('Barcode validated successfuly')
          const res = await axios.get(`${baseUrl}/countasset`)
          if (res?.data?.length > 0) {

          setAssests([...res?.data])
        }
     }
     catch(error:any){
      toast.error(error)
     }
  }

  return (
    <div className="barcode-box">
    <div className='flex flex-row justify-between items-center gap-4'>  <div><canvas ref={canvasRef} /></div>
    <div> {asset.validateId? <Check className="h-8 w-8 mr-2 text-green-600" />:<button className="bg-violet-500 text-white px-4 py-2 rounded" onClick={handleValidate}>Validate</button>} </div></div>
   
      <div className="asset-name">{asset.name}</div>
    </div>
  )
}

const AllAssetBarcodes = () => {
  const [assets, setAssests] = useState<any>([])
  const baseUrl = 'http://localhost:4000/api';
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
  const handleGeneratePDF = async () => {
    const element = document.getElementById('barcode-report')
    if (!element) return

    const canvas = await html2canvas(element)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')

    const imgProps = pdf.getImageProperties(imgData)
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('Asset-Barcodes.pdf')
  }

  return (
    <div className="p-6">
      <div className="border-b bg-gray-40 ">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/assets">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Assets
              </Link>
            </Button>
            <div>
              <h2 className="text-2xl font-semibold mb-4">All Asset Barcodes With Validations</h2>
              <p className="text-muted-foreground">View and validate Barcodes of each assets</p>
            </div>
          </div>
        </div>
      </div>
      <div id="barcode-report" className="barcode-grid mt-8">
        {assets.map((asset: any) => (
          <BarcodeCard key={asset.id} asset={asset} setAssests={setAssests}/>
          
        ))}
      </div>
     
    </div>
  )
}

export default AllAssetBarcodes
