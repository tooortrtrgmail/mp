import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CentreCard from "@/components/CentreCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Centres() {
  const [searchTerm, setSearchTerm] = useState("");
  const [regionFilter, setRegionFilter] = useState("all");

  const centres = [
    {
      id: "1",
      name: "Siyabuswa Community Learning Centre",
      type: "Main Centre",
      physicalAddress: "123 Main Street, Siyabuswa, Mpumalanga",
      telephone: "013 120 4063",
      postLiteracyPrograms: ["ABET Level 1-4", "Adult Literacy"],
      academicQualifications: ["NC(V) Level 2-4", "National Certificate"],
      skillsPrograms: ["Computer Literacy", "Business Skills", "Agriculture"],
      region: "Nkangala",
    },
    {
      id: "2",
      name: "Mbombela Learning Centre",
      type: "Main Centre",
      physicalAddress: "45 Mandela Drive, Mbombela, Mpumalanga",
      telephone: "013 755 2001",
      postLiteracyPrograms: ["ABET Level 1-4"],
      academicQualifications: ["NC(V) Level 2-4"],
      skillsPrograms: ["Hospitality", "Tourism", "Computer Skills"],
      region: "Ehlanzeni",
    },
    {
      id: "3",
      name: "Ermelo Satellite Centre",
      type: "Satellite Centre",
      physicalAddress: "78 Church Street, Ermelo, Mpumalanga",
      telephone: "017 811 3456",
      postLiteracyPrograms: ["Adult Literacy"],
      academicQualifications: ["National Certificate"],
      skillsPrograms: ["Business Skills", "Computer Literacy"],
      region: "Gert Sibande",
    },
    {
      id: "4",
      name: "Witbank Learning Centre",
      type: "Main Centre",
      physicalAddress: "12 Station Road, Witbank, Mpumalanga",
      telephone: "013 656 7890",
      postLiteracyPrograms: ["ABET Level 1-4", "Adult Literacy"],
      academicQualifications: ["NC(V) Level 2-4"],
      skillsPrograms: ["Mining Skills", "Safety Training", "Computer Literacy"],
      region: "Nkangala",
    },
    {
      id: "5",
      name: "Hazyview Satellite Centre",
      type: "Satellite Centre",
      physicalAddress: "56 Main Road, Hazyview, Mpumalanga",
      telephone: "013 737 8901",
      postLiteracyPrograms: ["Adult Literacy"],
      academicQualifications: ["National Certificate"],
      skillsPrograms: ["Agriculture", "Tourism"],
      region: "Ehlanzeni",
    },
    {
      id: "6",
      name: "Standerton Learning Centre",
      type: "Main Centre",
      physicalAddress: "33 Market Street, Standerton, Mpumalanga",
      telephone: "017 712 3456",
      postLiteracyPrograms: ["ABET Level 1-4"],
      academicQualifications: ["NC(V) Level 2-4", "National Certificate"],
      skillsPrograms: ["Business Skills", "Computer Literacy", "Agriculture"],
      region: "Gert Sibande",
    },
  ];

  const filteredCentres = centres.filter(centre => {
    const matchesSearch = centre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         centre.physicalAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = regionFilter === "all" || centre.region === regionFilter;
    return matchesSearch && matchesRegion;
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
              <Select value={regionFilter} onValueChange={setRegionFilter}>
                <SelectTrigger className="w-full md:w-[200px]" data-testid="select-region">
                  <SelectValue placeholder="Filter by region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="Nkangala">Nkangala</SelectItem>
                  <SelectItem value="Ehlanzeni">Ehlanzeni</SelectItem>
                  <SelectItem value="Gert Sibande">Gert Sibande</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCentres.map((centre) => (
                <CentreCard key={centre.id} {...centre} />
              ))}
            </div>

            {filteredCentres.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No centres found matching your search criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
