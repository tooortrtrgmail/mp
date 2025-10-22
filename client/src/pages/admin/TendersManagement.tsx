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
import { Plus, Pencil, Trash2, Calendar, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Tender } from "@shared/schema";
import { format } from "date-fns";

export default function TendersManagement() {
  const { data: tenders = [], isLoading } = useQuery<Tender[]>({ queryKey: ["/api/tenders"] });
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTender, setEditingTender] = useState<Tender | null>(null);
  const [formData, setFormData] = useState({
    tenderNumber: "",
    title: "",
    description: "",
    closingDate: "",
    documentUrl: "",
  });

  const resetForm = () => {
    setFormData({
      tenderNumber: "",
      title: "",
      description: "",
      closingDate: "",
      documentUrl: "",
    });
    setEditingTender(null);
  };

  const handleEdit = (tender: Tender) => {
    setEditingTender(tender);
    setFormData({
      tenderNumber: tender.tenderNumber,
      title: tender.title,
      description: tender.description,
      closingDate: format(new Date(tender.closingDate), "yyyy-MM-dd"),
      documentUrl: tender.documentUrl || "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingTender ? `/api/tenders/${editingTender.id}` : "/api/tenders";
      const method = editingTender ? "PATCH" : "POST";

      await apiRequest(method, url, {
        ...formData,
        closingDate: new Date(formData.closingDate).toISOString(),
      });

      toast({
        title: editingTender ? "Tender updated" : "Tender created",
        description: "Changes saved successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["/api/tenders"] });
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
    if (!confirm("Are you sure you want to delete this tender?")) return;

    try {
      await apiRequest("DELETE", `/api/tenders/${id}`);
      toast({
        title: "Tender deleted",
        description: "Tender removed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/tenders"] });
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
          <h1 className="text-3xl font-bold mb-2">Tenders Management</h1>
          <p className="text-muted-foreground">Manage procurement tenders and opportunities</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-tender">
              <Plus className="mr-2 h-4 w-4" />
              Add Tender
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingTender ? "Edit Tender" : "Add New Tender"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="tenderNumber">Tender Number *</Label>
                <Input
                  id="tenderNumber"
                  required
                  placeholder="e.g. TND-2025-001"
                  value={formData.tenderNumber}
                  onChange={(e) => setFormData({ ...formData, tenderNumber: e.target.value })}
                  data-testid="input-tender-number"
                />
              </div>
              <div>
                <Label htmlFor="title">Tender Title *</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  data-testid="input-title"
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
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  required
                  rows={5}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  data-testid="input-description"
                />
              </div>
              <div>
                <Label htmlFor="documentUrl">Document URL (optional)</Label>
                <Input
                  id="documentUrl"
                  type="url"
                  placeholder="https://example.com/tender-document.pdf"
                  value={formData.documentUrl}
                  onChange={(e) => setFormData({ ...formData, documentUrl: e.target.value })}
                  data-testid="input-document-url"
                />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" data-testid="button-submit">
                  {editingTender ? "Update Tender" : "Create Tender"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading tenders...</div>
          ) : tenders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No tenders found. Add your first tender to get started.</div>
          ) : (
            <div className="space-y-4">
              {tenders.map((tender) => (
                <div key={tender.id} className="border rounded-md p-4 hover-elevate" data-testid={`tender-${tender.id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{tender.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-sm px-2 py-1 rounded-md bg-muted">{tender.tenderNumber}</span>
                        <span className="text-sm px-2 py-1 rounded-md bg-muted flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Closes: {format(new Date(tender.closingDate), "MMM dd, yyyy")}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{tender.description}</p>
                      {tender.documentUrl && (
                        <a 
                          href={tender.documentUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-sm text-primary hover:underline flex items-center gap-1"
                          data-testid={`link-document-${tender.id}`}
                        >
                          <ExternalLink className="h-3 w-3" />
                          View Tender Document
                        </a>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => handleEdit(tender)} data-testid={`button-edit-${tender.id}`}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(tender.id)} data-testid={`button-delete-${tender.id}`}>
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
