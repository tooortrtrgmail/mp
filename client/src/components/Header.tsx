import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/">
            <a className="flex items-center gap-3 hover-elevate rounded-md px-2 py-1" data-testid="link-home">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
                  <span className="text-lg font-bold text-primary-foreground">MC</span>
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-bold text-foreground">MPUMALANGA CET</div>
                  <div className="text-xs text-muted-foreground">Community Education & Training</div>
                </div>
              </div>
            </a>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/">
              <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-nav-home">
                Home
              </a>
            </Link>
            
            <div className="relative group">
              <button className="px-4 py-2 text-sm font-medium hover-elevate rounded-md flex items-center gap-1" data-testid="button-nav-about">
                About <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block pt-2">
                <div className="bg-card border border-card-border rounded-md shadow-lg min-w-[200px] p-2">
                  <Link href="/about">
                    <a className="block px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-vision-mission">Vision & Mission</a>
                  </Link>
                  <Link href="/about#management">
                    <a className="block px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-management">Management</a>
                  </Link>
                  <Link href="/about#council">
                    <a className="block px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-council">Council</a>
                  </Link>
                  <Link href="/about#policies">
                    <a className="block px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-policies">Policies</a>
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/centres">
              <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-nav-centres">
                Centres
              </a>
            </Link>
            <Link href="/programmes">
              <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-nav-programmes">
                Programmes
              </a>
            </Link>
            <Link href="/careers">
              <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-nav-careers">
                Careers
              </a>
            </Link>
            <Link href="/procurement">
              <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-nav-procurement">
                Procurement
              </a>
            </Link>
            <Link href="/contact">
              <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-nav-contact">
                Contact
              </a>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" data-testid="button-search">
              <Search className="h-5 w-5" />
            </Button>
            <Link href="/enrol">
              <a className="hidden md:block">
                <Button data-testid="button-enrol">Enrol Today</Button>
              </a>
            </Link>
            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t py-4">
            <nav className="flex flex-col gap-2">
              <Link href="/">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-home">
                  Home
                </a>
              </Link>
              <Link href="/about">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-about">
                  About
                </a>
              </Link>
              <Link href="/centres">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-centres">
                  Centres
                </a>
              </Link>
              <Link href="/programmes">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-programmes">
                  Programmes
                </a>
              </Link>
              <Link href="/careers">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-careers">
                  Careers
                </a>
              </Link>
              <Link href="/procurement">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-procurement">
                  Procurement
                </a>
              </Link>
              <Link href="/contact">
                <a className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" data-testid="link-mobile-contact">
                  Contact
                </a>
              </Link>
              <Link href="/enrol">
                <a className="mt-2">
                  <Button className="w-full" data-testid="button-mobile-enrol">Enrol Today</Button>
                </a>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
