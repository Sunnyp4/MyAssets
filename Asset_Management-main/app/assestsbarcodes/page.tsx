'use client'

import { useEffect, useRef, useState } from 'react'
import JsBarcode from 'jsbarcode'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import './barcodes.css'
import axios from 'axios'
import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

// Replace this with your actual asset type
type Asset = {
  _id: string
  name: string
}

const BarcodeCard = ({ asset }: { asset: any }) => {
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

  return (
    <div className="barcode-box">
      <canvas ref={canvasRef} />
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
    <div className="min-h-screen  p-6">
      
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
              <h2 className="text-2xl font-semibold mb-4">All Asset Barcodes</h2>
              <p className="text-muted-foreground">View Barcodes of each assets</p>
            </div>
          </div>
        </div>
      </div>
      <div id="barcode-report" className="barcode-grid mt-8">
        {assets.map((asset: any) => (
          <BarcodeCard key={asset.id} asset={asset} />
        ))}
      </div>
      <button
        onClick={handleGeneratePDF}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded shadow"
      >
        Download Barcode Report (PDF)
      </button>
    </div>
  )
}

export default AllAssetBarcodes
