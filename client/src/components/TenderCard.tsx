import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, FileText } from "lucide-react";

interface TenderCardProps {
  id: string;
  tenderNumber: string;
  title: string;
  description: string;
  closingDate: string;
  documentUrl?: string;
}

export default function TenderCard({ id, tenderNumber, title, description, closingDate, documentUrl }: TenderCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-tender-${id}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1">
            <Badge variant="outline" className="mb-2" data-testid={`badge-number-${id}`}>{tenderNumber}</Badge>
            <h3 className="text-xl font-semibold" data-testid={`text-title-${id}`}>{title}</h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span data-testid={`text-closing-${id}`}>Closes: {closingDate}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground" data-testid={`text-description-${id}`}>{description}</p>
      </CardContent>
      <CardFooter className="gap-2">
        {documentUrl && (
          <Button variant="outline" className="flex-1" data-testid={`button-download-${id}`}>
            <Download className="mr-2 h-4 w-4" />
            Download Documents
          </Button>
        )}
        <Button className="flex-1" data-testid={`button-submit-${id}`}>
          <FileText className="mr-2 h-4 w-4" />
          Submit Tender
        </Button>
      </CardFooter>
    </Card>
  );
}
