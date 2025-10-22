import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgrammeCard from "@/components/ProgrammeCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import vocationalImage from "@assets/generated_images/Vocational_training_programme_bc46da0a.png";
import literacyImage from "@assets/generated_images/Adult_literacy_programme_fdfc101d.png";
import itImage from "@assets/generated_images/IT_skills_training_5ceaf22e.png";

export default function Programmes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const programmes = [
    {
      id: "1",
      title: "Business Management",
      category: "Vocational Training",
      description: "Learn essential business management skills including financial planning, marketing, and operations management for small and medium enterprises.",
      duration: "12 months",
      imageUrl: vocationalImage,
    },
    {
      id: "2",
      title: "Adult Basic Education",
      category: "Literacy",
      description: "Foundation literacy and numeracy skills for adults seeking to improve their educational qualifications. ABET Levels 1-4 available.",
      duration: "6 months",
      imageUrl: literacyImage,
    },
    {
      id: "3",
      title: "Information Technology",
      category: "Skills Programme",
      description: "Computer literacy and IT skills for the modern workplace, from basics to advanced applications including Microsoft Office and internet usage.",
      duration: "9 months",
      imageUrl: itImage,
    },
    {
      id: "4",
      title: "Hospitality & Tourism",
      category: "Vocational Training",
      description: "Professional training in hospitality services, customer care, and tourism management for the growing service industry.",
      duration: "12 months",
      imageUrl: vocationalImage,
    },
    {
      id: "5",
      title: "Agriculture Skills",
      category: "Skills Programme",
      description: "Practical agricultural skills including crop production, livestock management, and sustainable farming practices.",
      duration: "6 months",
      imageUrl: literacyImage,
    },
    {
      id: "6",
      title: "NC(V) Business Studies",
      category: "Academic Qualification",
      description: "National Certificate Vocational in Business Studies, Levels 2-4. Comprehensive business education leading to national qualification.",
      duration: "3 years",
      imageUrl: itImage,
    },
  ];

  const filteredProgrammes = programmes.filter(programme => {
    const matchesSearch = programme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         programme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || programme.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programmes</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Discover diverse learning opportunities designed to transform your future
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
                  placeholder="Search programmes..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search-programmes"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-[220px]" data-testid="select-category">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Vocational Training">Vocational Training</SelectItem>
                  <SelectItem value="Literacy">Literacy</SelectItem>
                  <SelectItem value="Skills Programme">Skills Programme</SelectItem>
                  <SelectItem value="Academic Qualification">Academic Qualification</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProgrammes.map((programme) => (
                <ProgrammeCard key={programme.id} {...programme} />
              ))}
            </div>

            {filteredProgrammes.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No programmes found matching your search criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
