import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, ShieldOff } from "lucide-react"
import type { Protocol } from "@/lib/data"

export function ProtocolList({ protocols }: { protocols: Protocol[] }) {
  const riskColorClass: Record<Protocol['risk'], string> = {
    Low: 'bg-green-500/20 text-green-500 border-green-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    High: 'bg-red-500/20 text-red-500 border-red-500/30',
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Yield Opportunities</CardTitle>
        <CardDescription>Available protocols on the Kaia network.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Protocol</TableHead>
              <TableHead className="text-right">APY</TableHead>
              <TableHead className="text-right">TVL</TableHead>
              <TableHead className="text-center">Risk</TableHead>
              <TableHead className="text-center">Audit</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {protocols.map((protocol) => (
              <TableRow key={protocol.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-muted">{protocol.logo}</div>
                    <span className="font-medium">{protocol.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium text-accent">{protocol.apy}%</TableCell>
                <TableCell className="text-right">${protocol.tvl}M</TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline" className={riskColorClass[protocol.risk]}>{protocol.risk}</Badge>
                </TableCell>
                <TableCell className="text-center flex justify-center items-center h-full">
                  {protocol.audit ? <ShieldCheck className="h-5 w-5 text-green-500" /> : <ShieldOff className="h-5 w-5 text-red-500" />}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
