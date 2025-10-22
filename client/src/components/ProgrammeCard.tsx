import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen } from "lucide-react";
import { Link } from "wouter";

interface ProgrammeCardProps {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  imageUrl?: string;
}

export default function ProgrammeCard({ id, title, category, description, duration, imageUrl }: ProgrammeCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate h-full flex flex-col" data-testid={`card-programme-${id}`}>
      {imageUrl && (
        <div className="h-48 overflow-hidden">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <CardHeader className="flex-none">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant="secondary" data-testid={`badge-category-${id}`}>{category}</Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>
        <h3 className="text-xl font-semibold" data-testid={`text-title-${id}`}>{title}</h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground line-clamp-3" data-testid={`text-description-${id}`}>{description}</p>
      </CardContent>
      <CardFooter className="flex-none">
        <Link href={`/programmes/${id}`}>
          <a className="w-full">
            <Button variant="outline" className="w-full" data-testid={`button-learn-more-${id}`}>
              <BookOpen className="mr-2 h-4 w-4" />
              Learn More
            </Button>
          </a>
        </Link>
      </CardFooter>
    </Card>
  );
}
