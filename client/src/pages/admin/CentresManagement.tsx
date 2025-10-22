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
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Centre } from "@shared/schema";

export default function CentresManagement() {
  const { data: centres = [], isLoading } = useQuery<Centre[]>({ queryKey: ["/api/centres"] });
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCentre, setEditingCentre] = useState<Centre | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    physicalAddress: "",
    telephone: "",
    postLiteracyPrograms: [] as string[],
    academicQualifications: [] as string[],
    skillsPrograms: [] as string[],
  });
  const [newProgram, setNewProgram] = useState("");
  const [newQualification, setNewQualification] = useState("");
  const [newSkill, setNewSkill] = useState("");

  const resetForm = () => {
    setFormData({
      name: "",
      type: "",
      physicalAddress: "",
      telephone: "",
      postLiteracyPrograms: [],
      academicQualifications: [],
      skillsPrograms: [],
    });
    setEditingCentre(null);
    setNewProgram("");
    setNewQualification("");
    setNewSkill("");
  };

  const handleEdit = (centre: Centre) => {
    setEditingCentre(centre);
    setFormData({
      name: centre.name,
      type: centre.type,
      physicalAddress: centre.physicalAddress,
      telephone: centre.telephone,
      postLiteracyPrograms: centre.postLiteracyPrograms || [],
      academicQualifications: centre.academicQualifications || [],
      skillsPrograms: centre.skillsPrograms || [],
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingCentre ? `/api/centres/${editingCentre.id}` : "/api/centres";
      const method = editingCentre ? "PATCH" : "POST";

      await apiRequest(method, url, formData);

      toast({
        title: editingCentre ? "Centre updated" : "Centre created",
        description: "Changes saved successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["/api/centres"] });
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
    if (!confirm("Are you sure you want to delete this centre?")) return;

    try {
      await apiRequest("DELETE", `/api/centres/${id}`);
      toast({
        title: "Centre deleted",
        description: "Centre removed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/centres"] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const addToArray = (field: "postLiteracyPrograms" | "academicQualifications" | "skillsPrograms", value: string, setter: (val: string) => void) => {
    if (!value.trim()) return;
    setFormData({ ...formData, [field]: [...formData[field], value.trim()] });
    setter("");
  };

  const removeFromArray = (field: "postLiteracyPrograms" | "academicQualifications" | "skillsPrograms", index: number) => {
    setFormData({ ...formData, [field]: formData[field].filter((_, i) => i !== index) });
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Centres Management</h1>
          <p className="text-muted-foreground">Manage community learning centres</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-centre">
              <Plus className="mr-2 h-4 w-4" />
              Add Centre
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingCentre ? "Edit Centre" : "Add New Centre"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Centre Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-name"
                />
              </div>
              <div>
                <Label htmlFor="type">Centre Type *</Label>
                <Input
                  id="type"
                  required
                  placeholder="e.g. Community Centre, Satellite Centre"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  data-testid="input-type"
                />
              </div>
              <div>
                <Label htmlFor="physicalAddress">Physical Address *</Label>
                <Textarea
                  id="physicalAddress"
                  required
                  rows={2}
                  value={formData.physicalAddress}
                  onChange={(e) => setFormData({ ...formData, physicalAddress: e.target.value })}
                  data-testid="input-address"
                />
              </div>
              <div>
                <Label htmlFor="telephone">Telephone *</Label>
                <Input
                  id="telephone"
                  required
                  placeholder="e.g. 013 123 4567"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  data-testid="input-telephone"
                />
              </div>

              <div>
                <Label>Post Literacy Programs</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newProgram}
                    onChange={(e) => setNewProgram(e.target.value)}
                    placeholder="Add a program"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addToArray("postLiteracyPrograms", newProgram, setNewProgram))}
                    data-testid="input-add-program"
                  />
                  <Button type="button" onClick={() => addToArray("postLiteracyPrograms", newProgram, setNewProgram)} data-testid="button-add-program">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.postLiteracyPrograms.map((program, index) => (
                    <span key={index} className="text-sm px-3 py-1 rounded-md bg-muted flex items-center gap-2" data-testid={`program-${index}`}>
                      {program}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeFromArray("postLiteracyPrograms", index)} />
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <Label>Academic Qualifications</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newQualification}
                    onChange={(e) => setNewQualification(e.target.value)}
                    placeholder="Add a qualification"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addToArray("academicQualifications", newQualification, setNewQualification))}
                    data-testid="input-add-qualification"
                  />
                  <Button type="button" onClick={() => addToArray("academicQualifications", newQualification, setNewQualification)} data-testid="button-add-qualification">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.academicQualifications.map((qual, index) => (
                    <span key={index} className="text-sm px-3 py-1 rounded-md bg-muted flex items-center gap-2" data-testid={`qualification-${index}`}>
                      {qual}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeFromArray("academicQualifications", index)} />
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <Label>Skills Programs</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skills program"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addToArray("skillsPrograms", newSkill, setNewSkill))}
                    data-testid="input-add-skill"
                  />
                  <Button type="button" onClick={() => addToArray("skillsPrograms", newSkill, setNewSkill)} data-testid="button-add-skill">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skillsPrograms.map((skill, index) => (
                    <span key={index} className="text-sm px-3 py-1 rounded-md bg-muted flex items-center gap-2" data-testid={`skill-${index}`}>
                      {skill}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeFromArray("skillsPrograms", index)} />
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" data-testid="button-submit">
                  {editingCentre ? "Update Centre" : "Create Centre"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading centres...</div>
          ) : centres.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No centres found. Add your first centre to get started.</div>
          ) : (
            <div className="space-y-4">
              {centres.map((centre) => (
                <div key={centre.id} className="border rounded-md p-4 hover-elevate" data-testid={`centre-${centre.id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{centre.name}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-sm px-2 py-1 rounded-md bg-muted">{centre.type}</span>
                      </div>
                      <p className="text-sm mb-1"><strong>Address:</strong> {centre.physicalAddress}</p>
                      <p className="text-sm mb-2"><strong>Telephone:</strong> {centre.telephone}</p>
                      {centre.postLiteracyPrograms && centre.postLiteracyPrograms.length > 0 && (
                        <p className="text-sm mb-1"><strong>Post Literacy:</strong> {centre.postLiteracyPrograms.join(", ")}</p>
                      )}
                      {centre.academicQualifications && centre.academicQualifications.length > 0 && (
                        <p className="text-sm mb-1"><strong>Qualifications:</strong> {centre.academicQualifications.join(", ")}</p>
                      )}
                      {centre.skillsPrograms && centre.skillsPrograms.length > 0 && (
                        <p className="text-sm"><strong>Skills:</strong> {centre.skillsPrograms.join(", ")}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => handleEdit(centre)} data-testid={`button-edit-${centre.id}`}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(centre.id)} data-testid={`button-delete-${centre.id}`}>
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
