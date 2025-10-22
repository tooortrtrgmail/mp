import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, School, MapPin, Briefcase, FileText, 
  Users, GraduationCap, LogOut, Menu, X 
} from "lucide-react";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [, setLocation] = useLocation();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
      setLocation("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/programmes", label: "Programmes", icon: School },
    { href: "/admin/centres", label: "Centres", icon: MapPin },
    { href: "/admin/vacancies", label: "Vacancies", icon: Briefcase },
    { href: "/admin/tenders", label: "Tenders", icon: FileText },
    { href: "/admin/students", label: "Student Registrations", icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      <aside className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block fixed lg:static inset-0 z-50 lg:z-auto w-64 bg-card border-r`}>
        <div className="p-6 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">MC</span>
            </div>
            <div>
              <div className="text-sm font-bold">CMS Admin</div>
              <div className="text-xs text-muted-foreground">Content Management</div>
            </div>
          </div>
          <Button 
            size="icon" 
            variant="ghost" 
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a
                className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium hover-elevate ${
                  location === item.href ? 'bg-primary text-primary-foreground' : ''
                }`}
                data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="border-b bg-card p-4 lg:hidden">
          <Button 
            size="icon" 
            variant="ghost"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="button-mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
