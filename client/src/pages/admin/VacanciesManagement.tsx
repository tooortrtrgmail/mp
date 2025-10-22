import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Users, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Vacancy, JobApplication } from "@shared/schema";
import { format } from "date-fns";

export default function VacanciesManagement() {
  const { data: vacancies = [], isLoading } = useQuery<Vacancy[]>({ queryKey: ["/api/vacancies"] });
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [applicationsDialogOpen, setApplicationsDialogOpen] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
  const [selectedVacancyId, setSelectedVacancyId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    closingDate: "",
    requirements: "",
    responsibilities: "",
  });

  const { data: applications = [] } = useQuery<JobApplication[]>({
    queryKey: ["/api/job-applications", selectedVacancyId],
    enabled: !!selectedVacancyId && applicationsDialogOpen,
  });

  const resetForm = () => {
    setFormData({
      title: "",
      department: "",
      closingDate: "",
      requirements: "",
      responsibilities: "",
    });
    setEditingVacancy(null);
  };

  const handleEdit = (vacancy: Vacancy) => {
    setEditingVacancy(vacancy);
    setFormData({
      title: vacancy.title,
      department: vacancy.department,
      closingDate: format(new Date(vacancy.closingDate), "yyyy-MM-dd"),
      requirements: vacancy.requirements,
      responsibilities: vacancy.responsibilities,
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingVacancy ? `/api/vacancies/${editingVacancy.id}` : "/api/vacancies";
      const method = editingVacancy ? "PATCH" : "POST";

      await apiRequest(method, url, {
        ...formData,
        closingDate: new Date(formData.closingDate).toISOString(),
      });

      toast({
        title: editingVacancy ? "Vacancy updated" : "Vacancy created",
        description: "Changes saved successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["/api/vacancies"] });
      setDialogOpen(false);
      resetForm();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this vacancy?")) return;

    try {
      await apiRequest("DELETE", `/api/vacancies/${id}`);
      toast({
        title: "Vacancy deleted",
        description: "Vacancy removed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/vacancies"] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleViewApplications = (vacancyId: string) => {
    setSelectedVacancyId(vacancyId);
    setApplicationsDialogOpen(true);
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Vacancies Management</h1>
          <p className="text-muted-foreground">Manage job vacancies and view applications</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-vacancy">
              <Plus className="mr-2 h-4 w-4" />
              Add Vacancy
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingVacancy ? "Edit Vacancy" : "Add New Vacancy"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  data-testid="input-title"
                />
              </div>
              <div>
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  required
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  data-testid="input-department"
                />
              </div>
              <div>
                <Label htmlFor="closingDate">Closing Date *</Label>
                <Input
                  id="closingDate"
                  type="date"
                  required
                  value={formData.closingDate}
                  onChange={(e) => setFormData({ ...formData, closingDate: e.target.value })}
                  data-testid="input-closing-date"
                />
              </div>
              <div>
                <Label htmlFor="requirements">Requirements *</Label>
                <Textarea
                  id="requirements"
                  required
                  rows={4}
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  data-testid="input-requirements"
                />
              </div>
              <div>
                <Label htmlFor="responsibilities">Responsibilities *</Label>
                <Textarea
                  id="responsibilities"
                  required
                  rows={4}
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                  data-testid="input-responsibilities"
                />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" data-testid="button-submit">
                  {editingVacancy ? "Update Vacancy" : "Create Vacancy"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading vacancies...</div>
          ) : vacancies.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No vacancies found. Add your first vacancy to get started.</div>
          ) : (
            <div className="space-y-4">
              {vacancies.map((vacancy) => (
                <div key={vacancy.id} className="border rounded-md p-4 hover-elevate" data-testid={`vacancy-${vacancy.id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{vacancy.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-sm px-2 py-1 rounded-md bg-muted">{vacancy.department}</span>
                        <span className="text-sm px-2 py-1 rounded-md bg-muted flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Closes: {format(new Date(vacancy.closingDate), "MMM dd, yyyy")}
                        </span>
                      </div>
                      <p className="text-sm mb-2"><strong>Requirements:</strong> {vacancy.requirements}</p>
                      <p className="text-sm mb-2"><strong>Responsibilities:</strong> {vacancy.responsibilities}</p>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleViewApplications(vacancy.id)}
                        data-testid={`button-view-applications-${vacancy.id}`}
                      >
                        <Users className="h-4 w-4 mr-2" />
                        View Applications
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => handleEdit(vacancy)} data-testid={`button-edit-${vacancy.id}`}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(vacancy.id)} data-testid={`button-delete-${vacancy.id}`}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={applicationsDialogOpen} onOpenChange={setApplicationsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Job Applications</DialogTitle>
          </DialogHeader>
          {applications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No applications received yet.</div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="border rounded-md p-4" data-testid={`application-${app.id}`}>
                  <h4 className="font-semibold mb-2">{app.fullName}</h4>
                  <p className="text-sm mb-1"><strong>Email:</strong> {app.email}</p>
                  <p className="text-sm mb-1"><strong>Phone:</strong> {app.phone}</p>
                  <p className="text-sm mb-2"><strong>Submitted:</strong> {format(new Date(app.submittedAt || ""), "MMM dd, yyyy HH:mm")}</p>
                  {app.coverLetter && (
                    <p className="text-sm mb-2"><strong>Cover Letter:</strong> {app.coverLetter}</p>
                  )}
                  {app.cvUrl && (
                    <a href={app.cvUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                      View CV
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
