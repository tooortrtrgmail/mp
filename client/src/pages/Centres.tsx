import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CentreCard from "@/components/CentreCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { Centre } from "@shared/schema";

export default function Centres() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: centres = [], isLoading } = useQuery<Centre[]>({ queryKey: ["/api/centres"] });

  const filteredCentres = centres.filter(centre => {
    const matchesSearch = centre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         centre.physicalAddress.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Learning Centres</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Find a community learning centre near you across Mpumalanga province
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search centres by name or location..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search-centres"
                />
              </div>
            </div>

            {isLoading ? (
              <div className="text-center py-12 text-muted-foreground">Loading centres...</div>
            ) : filteredCentres.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">No centres found matching your search criteria.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCentres.map((centre) => (
                  <CentreCard key={centre.id} {...centre} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
