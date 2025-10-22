import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VacancyCard from "@/components/VacancyCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Careers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  const vacancies = [
    {
      id: "1",
      title: "Lecturer: Business Studies",
      department: "Academic",
      closingDate: "30 Nov 2025",
      requirements: "Bachelor's degree in Business Administration or related field, 3+ years teaching experience, excellent communication skills, passion for adult education",
    },
    {
      id: "2",
      title: "IT Support Technician",
      department: "IT Services",
      closingDate: "15 Dec 2025",
      requirements: "Diploma in Information Technology, experience with network administration, hardware troubleshooting, and user support",
    },
    {
      id: "3",
      title: "Student Support Officer",
      department: "Student Services",
      closingDate: "20 Nov 2025",
      requirements: "Degree in Social Work or Counselling, experience working with adult learners, strong interpersonal skills",
    },
    {
      id: "4",
      title: "Finance Officer",
      department: "Finance",
      closingDate: "10 Dec 2025",
      requirements: "Bachelor's degree in Accounting or Finance, 2+ years experience in financial management, proficiency in accounting software",
    },
  ];

  const filteredVacancies = vacancies.filter(vacancy => {
    const matchesSearch = vacancy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vacancy.requirements.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === "all" || vacancy.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Career Opportunities</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Join our team and make a difference in community education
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
                  placeholder="Search vacancies..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search-vacancies"
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-full md:w-[200px]" data-testid="select-department">
                  <SelectValue placeholder="Filter by department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Academic">Academic</SelectItem>
                  <SelectItem value="IT Services">IT Services</SelectItem>
                  <SelectItem value="Student Services">Student Services</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVacancies.map((vacancy) => (
                <VacancyCard key={vacancy.id} {...vacancy} />
              ))}
            </div>

            {filteredVacancies.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No vacancies found matching your search criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
