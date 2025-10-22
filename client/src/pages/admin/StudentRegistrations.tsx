import { useQuery } from "@tanstack/react-query";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { StudentRegistration, Programme, Centre } from "@shared/schema";
import { format } from "date-fns";

export default function StudentRegistrations() {
  const { data: registrations = [], isLoading } = useQuery<StudentRegistration[]>({ 
    queryKey: ["/api/student-registrations"] 
  });
  const { data: programmes = [] } = useQuery<Programme[]>({ queryKey: ["/api/programmes"] });
  const { data: centres = [] } = useQuery<Centre[]>({ queryKey: ["/api/centres"] });
  const { toast } = useToast();

  const getProgrammeName = (programmeId: string) => {
    const programme = programmes.find(p => p.id === programmeId);
    return programme?.title || "Unknown Programme";
  };

  const getCentreName = (centreId: string) => {
    const centre = centres.find(c => c.id === centreId);
    return centre?.name || "Unknown Centre";
  };

  const handleStatusChange = async (registrationId: string, newStatus: string) => {
    try {
      await apiRequest("PATCH", `/api/student-registrations/${registrationId}/status`, { status: newStatus });

      toast({
        title: "Status updated",
        description: `Registration status changed to ${newStatus}`,
      });

      queryClient.invalidateQueries({ queryKey: ["/api/student-registrations"] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "default";
      case "rejected":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Student Registrations</h1>
        <p className="text-muted-foreground">Review and manage student registration applications</p>
      </div>

      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading registrations...</div>
          ) : registrations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No student registrations found.</div>
          ) : (
            <div className="space-y-4">
              {registrations.map((registration) => (
                <div 
                  key={registration.id} 
                  className="border rounded-md p-4 hover-elevate" 
                  data-testid={`registration-${registration.id}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{registration.fullName}</h3>
                        <Badge variant={getStatusVariant(registration.status)} data-testid={`status-${registration.id}`}>
                          {registration.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm mb-2">
                        <p><strong>Email:</strong> {registration.email}</p>
                        <p><strong>Phone:</strong> {registration.phone}</p>
                        <p><strong>ID Number:</strong> {registration.idNumber}</p>
                        <p><strong>Submitted:</strong> {format(new Date(registration.submittedAt || ""), "MMM dd, yyyy HH:mm")}</p>
                      </div>
                      <p className="text-sm mb-1"><strong>Programme:</strong> {getProgrammeName(registration.programmeId)}</p>
                      <p className="text-sm mb-1"><strong>Centre:</strong> {getCentreName(registration.centreId)}</p>
                      <p className="text-sm mb-3"><strong>Address:</strong> {registration.address}</p>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Update Status:</span>
                        <Select 
                          value={registration.status} 
                          onValueChange={(value) => handleStatusChange(registration.id, value)}
                        >
                          <SelectTrigger className="w-40" data-testid={`select-status-${registration.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
