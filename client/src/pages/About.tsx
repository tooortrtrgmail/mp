import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProfileCard from "@/components/ProfileCard";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, Search } from "lucide-react";
import { useState } from "react";
import adminImage from "@assets/generated_images/College_administrator_portrait_f10253ef.png";

export default function About() {
  const [searchTerm, setSearchTerm] = useState("");

  const management = [
    { id: "1", name: "Dr. Thabo Mthembu", title: "Principal", role: "Management", imageUrl: adminImage, bio: "Experienced educator with over 20 years in community education" },
    { id: "2", name: "Ms. Nomsa Khumalo", title: "Deputy Principal", role: "Management", bio: "Dedicated to academic excellence and student success" },
    { id: "3", name: "Mr. Sipho Nkosi", title: "Chief Financial Officer", role: "Management", bio: "Financial strategist ensuring fiscal responsibility" },
    { id: "4", name: "Dr. Lerato Mokoena", title: "Academic Director", role: "Management", bio: "Champion of innovative teaching methodologies" },
  ];

  const council = [
    { id: "5", name: "Prof. Mandla Dlamini", title: "Council Chairperson", role: "Council", bio: "Educational policy expert and community leader" },
    { id: "6", name: "Mrs. Grace Ndlovu", title: "Council Member", role: "Council", bio: "Business professional and education advocate" },
    { id: "7", name: "Mr. Joseph Mahlangu", title: "Council Member", role: "Council", bio: "Community representative and stakeholder liaison" },
    { id: "8", name: "Dr. Zanele Sithole", title: "Council Member", role: "Council", bio: "Academic researcher and policy advisor" },
  ];

  const policies = [
    { name: "Student Code of Conduct", category: "Student Policies", date: "2025-01-15" },
    { name: "Assessment Policy", category: "Academic Policies", date: "2025-01-10" },
    { name: "Admissions Policy", category: "Institutional Policies", date: "2024-12-20" },
    { name: "Financial Aid Policy", category: "Financial Policies", date: "2024-12-15" },
    { name: "Staff Development Policy", category: "HR Policies", date: "2024-11-30" },
  ];

  const filteredPolicies = policies.filter(policy =>
    policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-r from-primary to-chart-2 text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Learn more about our institution, leadership, and commitment to excellence
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-semibold mb-4 text-primary">Our Vision</h2>
                  <p className="text-lg">
                    To be a community needs driven college that brings inspiration and hope to out of school youth and adults.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-chart-2">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-semibold mb-4" style={{ color: 'hsl(var(--chart-2))' }}>Our Mission</h2>
                  <p className="text-lg">
                    To strengthen our Mpumalanga community through responsive and quality education and training programmes to address local socio-economic and developmental needs.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div id="management" className="mb-20">
              <h2 className="text-3xl font-bold mb-8">Management Team</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {management.map((member) => (
                  <ProfileCard key={member.id} {...member} />
                ))}
              </div>
            </div>

            <div id="council" className="mb-20">
              <h2 className="text-3xl font-bold mb-8">College Council</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {council.map((member) => (
                  <ProfileCard key={member.id} {...member} />
                ))}
              </div>
            </div>

            <div id="policies">
              <h2 className="text-3xl font-bold mb-8">College Policies</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search policies..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        data-testid="input-search-policies"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold">Policy Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Category</th>
                          <th className="text-left py-3 px-4 font-semibold">Date</th>
                          <th className="text-right py-3 px-4 font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPolicies.map((policy, idx) => (
                          <tr key={idx} className="border-b hover-elevate" data-testid={`row-policy-${idx}`}>
                            <td className="py-3 px-4">{policy.name}</td>
                            <td className="py-3 px-4 text-muted-foreground">{policy.category}</td>
                            <td className="py-3 px-4 text-muted-foreground">{policy.date}</td>
                            <td className="py-3 px-4 text-right">
                              <Button size="sm" variant="ghost" data-testid={`button-download-${idx}`}>
                                <Download className="h-4 w-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
