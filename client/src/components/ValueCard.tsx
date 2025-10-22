import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ValueCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ValueCard({ icon: Icon, title, description }: ValueCardProps) {
  return (
    <Card className="hover-elevate h-full" data-testid={`card-value-${title.toLowerCase()}`}>
      <CardContent className="p-6 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 text-primary mb-4">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold mb-2" data-testid={`text-title-${title.toLowerCase()}`}>{title}</h3>
        <p className="text-sm text-muted-foreground" data-testid={`text-description-${title.toLowerCase()}`}>{description}</p>
      </CardContent>
    </Card>
  );
}
