import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Phone, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiRequest("POST", "/api/newsletter", { email });
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to subscribe to newsletter",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Mpumalanga CET College</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Empowering communities through responsive and quality education and training programmes.
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" className="hover-elevate" data-testid="button-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover-elevate" data-testid="button-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover-elevate" data-testid="button-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover-elevate" data-testid="button-whatsapp">
                <SiWhatsapp className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/about">
                <a className="text-sm text-muted-foreground hover:text-foreground hover-elevate rounded-md px-2 py-1 inline-block" data-testid="link-footer-about">About Us</a>
              </Link>
              <Link href="/centres">
                <a className="text-sm text-muted-foreground hover:text-foreground hover-elevate rounded-md px-2 py-1 inline-block" data-testid="link-footer-centres">Centres</a>
              </Link>
              <Link href="/programmes">
                <a className="text-sm text-muted-foreground hover:text-foreground hover-elevate rounded-md px-2 py-1 inline-block" data-testid="link-footer-programmes">Programmes</a>
              </Link>
              <Link href="/careers">
                <a className="text-sm text-muted-foreground hover:text-foreground hover-elevate rounded-md px-2 py-1 inline-block" data-testid="link-footer-careers">Careers</a>
              </Link>
              <Link href="/procurement">
                <a className="text-sm text-muted-foreground hover:text-foreground hover-elevate rounded-md px-2 py-1 inline-block" data-testid="link-footer-procurement">Procurement</a>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="flex flex-col gap-3">
              <div className="flex gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Siyabuswa, Mpumalanga, South Africa</span>
              </div>
              <div className="flex gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <a href="tel:0131204063" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-phone">013 120 4063</a>
              </div>
              <div className="flex gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <a href="mailto:info@mpumalangacetc.co.za" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-email">info@mpumalangacetc.co.za</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Stay updated with our latest news and events
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter-email"
              />
              <Button type="submit" disabled={submitting} data-testid="button-subscribe">
                {submitting ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Mpumalanga CET College. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
