import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone } from "lucide-react";

interface CentreCardProps {
  id: string;
  name: string;
  type: string;
  physicalAddress: string;
  telephone: string;
  postLiteracyPrograms?: string[];
  academicQualifications?: string[];
  skillsPrograms?: string[];
}

export default function CentreCard({
  id,
  name,
  type,
  physicalAddress,
  telephone,
  postLiteracyPrograms = [],
  academicQualifications = [],
  skillsPrograms = [],
}: CentreCardProps) {
  return (
    <Card className="h-full hover-elevate" data-testid={`card-centre-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-xl font-semibold flex-1" data-testid={`text-name-${id}`}>{name}</h3>
          <Badge variant="outline" data-testid={`badge-type-${id}`}>{type}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <span className="text-muted-foreground" data-testid={`text-address-${id}`}>{physicalAddress}</span>
        </div>
        <div className="flex gap-2 text-sm">
          <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <a href={`tel:${telephone}`} className="text-primary hover:underline" data-testid={`link-phone-${id}`}>
            {telephone}
          </a>
        </div>

        {postLiteracyPrograms.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Post Literacy Programmes</h4>
            <div className="flex flex-wrap gap-1">
              {postLiteracyPrograms.map((prog, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-literacy-${id}-${idx}`}>
                  {prog}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {academicQualifications.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Academic Qualifications</h4>
            <div className="flex flex-wrap gap-1">
              {academicQualifications.map((qual, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-academic-${id}-${idx}`}>
                  {qual}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {skillsPrograms.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Skills Programmes</h4>
            <div className="flex flex-wrap gap-1">
              {skillsPrograms.map((skill, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-skill-${id}-${idx}`}>
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
