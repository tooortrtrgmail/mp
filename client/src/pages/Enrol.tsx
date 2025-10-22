import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileUp, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Programme, Centre } from "@shared/schema";

export default function Enrol() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    idNumber: "",
    email: "",
    phone: "",
    address: "",
    programmeId: "",
    centreId: "",
  });

  const { data: programmes = [], isLoading: programmesLoading } = useQuery<Programme[]>({ queryKey: ["/api/programmes"] });
  const { data: centres = [], isLoading: centresLoading } = useQuery<Centre[]>({ queryKey: ["/api/centres"] });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiRequest("POST", "/api/student-registrations", formData);
      setStep(4);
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

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Student Registration</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Start your journey with us today
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-3xl mx-auto px-6 md:px-8">
            {step < 4 && (
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        s <= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                        {s}
                      </div>
                      {s < 3 && (
                        <div className={`flex-1 h-1 mx-2 ${
                          s < step ? 'bg-primary' : 'bg-muted'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-sm">
                  <span className={step >= 1 ? 'text-foreground font-medium' : 'text-muted-foreground'}>Personal Info</span>
                  <span className={step >= 2 ? 'text-foreground font-medium' : 'text-muted-foreground'}>Programme Selection</span>
                  <span className={step >= 3 ? 'text-foreground font-medium' : 'text-muted-foreground'}>Documents</span>
                </div>
              </div>
            )}

            <Card>
              <CardContent className="p-8">
                {step === 1 && (
                  <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="space-y-6">
                    <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
                    
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        data-testid="input-full-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="idNumber">ID Number *</Label>
                      <Input
                        id="idNumber"
                        required
                        value={formData.idNumber}
                        onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                        data-testid="input-id-number"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Physical Address *</Label>
                      <Input
                        id="address"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        data-testid="input-address"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" data-testid="button-next-step1">
                      Next: Programme Selection
                    </Button>
                  </form>
                )}

                {step === 2 && (
                  <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="space-y-6">
                    <h2 className="text-2xl font-semibold mb-6">Select Your Programme</h2>

                    <div>
                      <Label htmlFor="programme">Programme *</Label>
                      <Select value={formData.programmeId} onValueChange={(value) => setFormData({ ...formData, programmeId: value })}>
                        <SelectTrigger data-testid="select-programme">
                          <SelectValue placeholder={programmesLoading ? "Loading programmes..." : "Choose a programme"} />
                        </SelectTrigger>
                        <SelectContent>
                          {programmes.map((programme) => (
                            <SelectItem key={programme.id} value={programme.id}>
                              {programme.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="centre">Preferred Learning Centre *</Label>
                      <Select value={formData.centreId} onValueChange={(value) => setFormData({ ...formData, centreId: value })}>
                        <SelectTrigger data-testid="select-centre">
                          <SelectValue placeholder={centresLoading ? "Loading centres..." : "Choose a centre"} />
                        </SelectTrigger>
                        <SelectContent>
                          {centres.map((centre) => (
                            <SelectItem key={centre.id} value={centre.id}>
                              {centre.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-4">
                      <Button type="button" variant="outline" onClick={prevStep} className="flex-1" data-testid="button-back-step2">
                        Back
                      </Button>
                      <Button type="submit" className="flex-1" data-testid="button-next-step2">
                        Next: Upload Documents
                      </Button>
                    </div>
                  </form>
                )}

                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h2 className="text-2xl font-semibold mb-6">Upload Required Documents</h2>

                    <div>
                      <Label>ID Document *</Label>
                      <div className="mt-2 border-2 border-dashed rounded-md p-6 text-center hover-elevate">
                        <FileUp className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-2">Upload a copy of your ID document</p>
                        <Button type="button" variant="outline" data-testid="button-upload-id">
                          Choose File
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label>Proof of Address</Label>
                      <div className="mt-2 border-2 border-dashed rounded-md p-6 text-center hover-elevate">
                        <FileUp className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-2">Upload a recent proof of address</p>
                        <Button type="button" variant="outline" data-testid="button-upload-address">
                          Choose File
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button type="button" variant="outline" onClick={prevStep} className="flex-1" disabled={submitting} data-testid="button-back-step3">
                        Back
                      </Button>
                      <Button type="submit" className="flex-1" disabled={submitting} data-testid="button-submit-registration">
                        {submitting ? "Submitting..." : "Submit Registration"}
                      </Button>
                    </div>
                  </form>
                )}

                {step === 4 && (
                  <div className="text-center py-12">
                    <CheckCircle className="h-16 w-16 text-chart-3 mx-auto mb-4" />
                    <h2 className="text-2xl font-semibold mb-4">Registration Successful!</h2>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                      Thank you for registering with Mpumalanga CET College. We will review your application and contact you within 5 business days.
                    </p>
                    <Button onClick={() => window.location.href = '/'} data-testid="button-return-home">
                      Return to Home
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
