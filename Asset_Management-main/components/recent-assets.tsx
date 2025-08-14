import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, HardDrive, MoreHorizontal } from "lucide-react"
import Link from "next/link"



export function RecentAssets({recentAssets}:any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Assets</CardTitle>
        <CardDescription>Latest assets added to the system</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentAssets.map((asset:any) => (
            <div key={asset.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {asset.type === "physical" ? <Package className="h-4 w-4" /> : <HardDrive className="h-4 w-4" />}
                </div>
                <div>
                  <p className="font-medium">{asset.name}</p>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>{asset.category}</span>
                    <Badge
                     style={{backgroundColor:asset.status === '1'?'green':asset.status === "2"?'yellow':'red'}}
                      variant={
                        asset.status === "1"
                          ? "default"
                          : asset.status === "2"
                            ? "secondary"
                            : "destructive"
                      }
                      className="text-xs"
                    >
                       {asset.status==='1'?'Active':asset.status==='2'?'Maintanance':'destructive'}
                    </Badge>
                  </div>
                  {asset.assignedTo && <p className="text-xs text-muted-foreground">Assigned to: {asset.assignedTo}</p>}
                  {asset.location && <p className="text-xs text-muted-foreground">Location: {asset.location}</p>}
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button variant="outline" className="w-full bg-transparent" asChild>
            <Link href="/assets">View All Assets</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
