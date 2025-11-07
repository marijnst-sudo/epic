import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface PriorityCarrier {
  id: string;
  name: string;
  deliveries: number;
}

interface PriorityCarriersListProps {
  carriers: PriorityCarrier[];
  title?: string;
}

export default function PriorityCarriersList({ carriers, title = "Prio A" }: PriorityCarriersListProps) {
  return (
    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20" data-testid="card-priority-carriers">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border/50 overflow-hidden bg-background/50">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="font-semibold">Name</TableHead>
                <TableHead className="text-right font-semibold"># Deliveries</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {carriers.map((carrier, index) => (
                <TableRow 
                  key={carrier.id}
                  className={index % 2 === 0 ? "bg-background/50" : "bg-muted/10"}
                  data-testid={`row-priority-carrier-${carrier.id}`}
                >
                  <TableCell className="font-medium">
                    {carrier.name}
                  </TableCell>
                  <TableCell className="text-right font-mono font-medium">
                    {carrier.deliveries.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
