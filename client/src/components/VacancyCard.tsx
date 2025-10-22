import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Briefcase } from "lucide-react";
import { Link } from "wouter";

interface VacancyCardProps {
  id: string;
  title: string;
  department: string;
  closingDate: string;
  requirements: string;
}

export default function VacancyCard({ id, title, department, closingDate, requirements }: VacancyCardProps) {
  return (
    <Card className="hover-elevate h-full flex flex-col" data-testid={`card-vacancy-${id}`}>
      <CardHeader className="flex-none">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-xl font-semibold flex-1" data-testid={`text-title-${id}`}>{title}</h3>
          <Badge variant="outline" data-testid={`badge-department-${id}`}>{department}</Badge>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span data-testid={`text-closing-${id}`}>Closes: {closingDate}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <h4 className="text-sm font-medium mb-2">Requirements</h4>
        <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-requirements-${id}`}>{requirements}</p>
      </CardContent>
      <CardFooter className="flex-none gap-2">
        <Link href={`/careers/${id}`}>
          <a className="flex-1">
            <Button variant="outline" className="w-full" data-testid={`button-view-${id}`}>
              View Details
            </Button>
          </a>
        </Link>
        <Link href={`/careers/apply/${id}`}>
          <a className="flex-1">
            <Button className="w-full" data-testid={`button-apply-${id}`}>
              Apply Now
            </Button>
          </a>
        </Link>
      </CardFooter>
    </Card>
  );
}
