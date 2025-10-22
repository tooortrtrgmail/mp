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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Programme } from "@shared/schema";

export default function ProgrammesManagement() {
  const { data: programmes = [], isLoading } = useQuery<Programme[]>({ queryKey: ["/api/programmes"] });
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProgramme, setEditingProgramme] = useState<Programme | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    admissionRequirements: "",
    duration: "",
    imageUrl: "",
  });

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      admissionRequirements: "",
      duration: "",
      imageUrl: "",
    });
    setEditingProgramme(null);
  };

  const handleEdit = (programme: Programme) => {
    setEditingProgramme(programme);
    setFormData({
      title: programme.title,
      category: programme.category,
      description: programme.description,
      admissionRequirements: programme.admissionRequirements,
      duration: programme.duration,
      imageUrl: programme.imageUrl || "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingProgramme ? `/api/programmes/${editingProgramme.id}` : "/api/programmes";
      const method = editingProgramme ? "PATCH" : "POST";

      await apiRequest(url, {
        method,
        body: JSON.stringify(formData),
      });

      toast({
        title: editingProgramme ? "Programme updated" : "Programme created",
        description: "Changes saved successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["/api/programmes"] });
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
    if (!confirm("Are you sure you want to delete this programme?")) return;

    try {
      await apiRequest(`/api/programmes/${id}`, { method: "DELETE" });
      toast({
        title: "Programme deleted",
        description: "Programme removed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/programmes"] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Programmes Management</h1>
          <p className="text-muted-foreground">Manage educational programmes offered by the college</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-programme">
              <Plus className="mr-2 h-4 w-4" />
              Add Programme
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProgramme ? "Edit Programme" : "Add New Programme"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Programme Title *</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  data-testid="input-title"
                />
              </div>
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger data-testid="select-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Vocational Training">Vocational Training</SelectItem>
                    <SelectItem value="Literacy">Literacy</SelectItem>
                    <SelectItem value="Skills Programme">Skills Programme</SelectItem>
                    <SelectItem value="Academic Qualification">Academic Qualification</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="duration">Duration *</Label>
                <Input
                  id="duration"
                  required
                  placeholder="e.g. 12 months"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  data-testid="input-duration"
                />
              </div>
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  data-testid="input-description"
                />
              </div>
              <div>
                <Label htmlFor="admissionRequirements">Admission Requirements *</Label>
                <Textarea
                  id="admissionRequirements"
                  required
                  rows={3}
                  value={formData.admissionRequirements}
                  onChange={(e) => setFormData({ ...formData, admissionRequirements: e.target.value })}
                  data-testid="input-requirements"
                />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" data-testid="button-submit">
                  {editingProgramme ? "Update Programme" : "Create Programme"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading programmes...</div>
          ) : programmes.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No programmes found. Add your first programme to get started.</div>
          ) : (
            <div className="space-y-4">
              {programmes.map((programme) => (
                <div key={programme.id} className="border rounded-md p-4 hover-elevate" data-testid={`programme-${programme.id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{programme.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-sm px-2 py-1 rounded-md bg-muted">{programme.category}</span>
                        <span className="text-sm px-2 py-1 rounded-md bg-muted">{programme.duration}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{programme.description}</p>
                      <p className="text-sm"><strong>Requirements:</strong> {programme.admissionRequirements}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => handleEdit(programme)} data-testid={`button-edit-${programme.id}`}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(programme.id)} data-testid={`button-delete-${programme.id}`}>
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
    </AdminLayout>
  );
}
