import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface ProfileCardProps {
  id: string;
  name: string;
  title: string;
  role: string;
  imageUrl?: string;
  bio?: string;
}

export default function ProfileCard({ id, name, title, role, imageUrl, bio }: ProfileCardProps) {
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2);

  return (
    <Card className="hover-elevate h-full" data-testid={`card-profile-${id}`}>
      <CardContent className="p-6 flex flex-col items-center text-center">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src={imageUrl} alt={name} />
          <AvatarFallback className="text-xl bg-primary text-primary-foreground">{initials}</AvatarFallback>
        </Avatar>
        <h3 className="text-lg font-semibold mb-1" data-testid={`text-name-${id}`}>{name}</h3>
        <p className="text-sm font-medium text-primary mb-2" data-testid={`text-title-${id}`}>{title}</p>
        <Badge variant="secondary" className="mb-3" data-testid={`badge-role-${id}`}>{role}</Badge>
        {bio && (
          <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-bio-${id}`}>{bio}</p>
        )}
      </CardContent>
    </Card>
  );
}
