import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TenderCard from "@/components/TenderCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import type { Tender } from "@shared/schema";

export default function Procurement() {
  const { toast } = useToast();
  const { data: tendersData = [], isLoading } = useQuery<Tender[]>({ queryKey: ["/api/tenders"] });
  const [submitting, setSubmitting] = useState(false);
  const [vendorForm, setVendorForm] = useState({
    companyName: "",
    registrationNumber: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    servicesOffered: "",
  });

  const tenders = tendersData.map(t => ({
    ...t,
    closingDate: format(new Date(t.closingDate), "dd MMM yyyy"),
    documentUrl: t.documentUrl ?? undefined
  }));

  const handleVendorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiRequest("POST", "/api/vendor-registrations", vendorForm);
      toast({
        title: "Registration submitted",
        description: "Your vendor registration has been received. We will review and contact you soon.",
      });
      setVendorForm({
        companyName: "",
        registrationNumber: "",
        contactPerson: "",
        email: "",
        phone: "",
        address: "",
        servicesOffered: "",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit registration",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Procurement</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Vendor registration and tender opportunities
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <Tabs defaultValue="tenders" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
                <TabsTrigger value="tenders" data-testid="tab-tenders">Active Tenders</TabsTrigger>
                <TabsTrigger value="register" data-testid="tab-register">Vendor Registration</TabsTrigger>
              </TabsList>

              <TabsContent value="tenders">
                {isLoading ? (
                  <div className="text-center py-12 text-muted-foreground">Loading tenders...</div>
                ) : tenders.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">No active tenders at this time.</div>
                ) : (
                  <div className="space-y-6">
                    {tenders.map((tender) => (
                      <TenderCard key={tender.id} {...tender} />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="register">
                <Card className="max-w-3xl mx-auto">
                  <CardHeader>
                    <h2 className="text-2xl font-semibold">Vendor Registration</h2>
                    <p className="text-muted-foreground">
                      Register your company to be added to our procurement database
                    </p>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleVendorSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="companyName">Company Name *</Label>
                          <Input
                            id="companyName"
                            required
                            value={vendorForm.companyName}
                            onChange={(e) => setVendorForm({ ...vendorForm, companyName: e.target.value })}
                            data-testid="input-company-name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="registrationNumber">Registration Number *</Label>
                          <Input
                            id="registrationNumber"
                            required
                            value={vendorForm.registrationNumber}
                            onChange={(e) => setVendorForm({ ...vendorForm, registrationNumber: e.target.value })}
                            data-testid="input-registration-number"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="contactPerson">Contact Person *</Label>
                          <Input
                            id="contactPerson"
                            required
                            value={vendorForm.contactPerson}
                            onChange={(e) => setVendorForm({ ...vendorForm, contactPerson: e.target.value })}
                            data-testid="input-contact-person"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            required
                            value={vendorForm.phone}
                            onChange={(e) => setVendorForm({ ...vendorForm, phone: e.target.value })}
                            data-testid="input-phone"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={vendorForm.email}
                          onChange={(e) => setVendorForm({ ...vendorForm, email: e.target.value })}
                          data-testid="input-email"
                        />
                      </div>

                      <div>
                        <Label htmlFor="address">Physical Address *</Label>
                        <Textarea
                          id="address"
                          required
                          value={vendorForm.address}
                          onChange={(e) => setVendorForm({ ...vendorForm, address: e.target.value })}
                          data-testid="input-address"
                        />
                      </div>

                      <div>
                        <Label htmlFor="servicesOffered">Services/Products Offered *</Label>
                        <Textarea
                          id="servicesOffered"
                          required
                          placeholder="Describe the services or products your company offers..."
                          value={vendorForm.servicesOffered}
                          onChange={(e) => setVendorForm({ ...vendorForm, servicesOffered: e.target.value })}
                          data-testid="input-services"
                        />
                      </div>

                      <div>
                        <Label>Supporting Documents</Label>
                        <div className="mt-2 border-2 border-dashed rounded-md p-6 text-center hover-elevate">
                          <FileUp className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mb-2">
                            Upload company registration, tax clearance, and other required documents
                          </p>
                          <Button type="button" variant="outline" data-testid="button-upload-docs">
                            Choose Files
                          </Button>
                        </div>
                      </div>

                      <Button type="submit" size="lg" className="w-full" disabled={submitting} data-testid="button-submit-registration">
                        {submitting ? "Submitting..." : "Submit Registration"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
