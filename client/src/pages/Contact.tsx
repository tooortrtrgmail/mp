import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Get in touch with us for any inquiries or information
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-primary/10 p-3 rounded-md">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Physical Address</h3>
                      <p className="text-muted-foreground">
                        Mpumalanga CET College<br />
                        Siyabuswa<br />
                        Mpumalanga<br />
                        South Africa
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-primary/10 p-3 rounded-md">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Telephone</h3>
                      <a href="tel:0131204063" className="text-primary hover:underline" data-testid="link-phone">
                        013 120 4063
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-primary/10 p-3 rounded-md">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Email</h3>
                      <a href="mailto:info@mpumalangacetc.co.za" className="text-primary hover:underline" data-testid="link-email">
                        info@mpumalangacetc.co.za
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-md">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Office Hours</h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 8:00 AM - 4:30 PM<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">General Inquiries</h4>
                      <p className="text-sm text-muted-foreground">
                        For general information about our college and programmes
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Student Admissions</h4>
                      <p className="text-sm text-muted-foreground">
                        Questions about enrolment, requirements, and registration
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Career Opportunities</h4>
                      <p className="text-sm text-muted-foreground">
                        Employment inquiries and application support
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Procurement</h4>
                      <p className="text-sm text-muted-foreground">
                        Vendor registration and tender information
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <p className="text-muted-foreground">Map location placeholder</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
