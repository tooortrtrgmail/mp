import { useQuery } from "@tanstack/react-query";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { School, MapPin, Briefcase, FileText, Users, GraduationCap } from "lucide-react";

export default function AdminDashboard() {
  const { data: programmes = [] } = useQuery({ queryKey: ["/api/programmes"] });
  const { data: centres = [] } = useQuery({ queryKey: ["/api/centres"] });
  const { data: vacancies = [] } = useQuery({ queryKey: ["/api/vacancies"] });
  const { data: tenders = [] } = useQuery({ queryKey: ["/api/tenders"] });
  const { data: applications = [] } = useQuery({ queryKey: ["/api/job-applications"] });
  const { data: students = [] } = useQuery({ queryKey: ["/api/student-registrations"] });

  const stats = [
    { label: "Total Programmes", value: programmes.length, icon: School, color: "text-primary" },
    { label: "Learning Centres", value: centres.length, icon: MapPin, color: "text-chart-2" },
    { label: "Active Vacancies", value: vacancies.length, icon: Briefcase, color: "text-chart-3" },
    { label: "Active Tenders", value: tenders.length, icon: FileText, color: "text-chart-4" },
    { label: "Job Applications", value: applications.length, icon: Users, color: "text-chart-5" },
    { label: "Student Registrations", value: students.length, icon: GraduationCap, color: "text-primary" },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the Mpumalanga CET College CMS</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} data-testid={`card-stat-${index}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold" data-testid={`text-value-${index}`}>{stat.value}</p>
                </div>
                <div className={`p-3 rounded-md bg-muted ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Quick Actions</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="/admin/programmes" className="p-4 border rounded-md hover-elevate" data-testid="link-manage-programmes">
                <School className="h-5 w-5 mb-2 text-primary" />
                <h3 className="font-medium">Manage Programmes</h3>
                <p className="text-sm text-muted-foreground">Add, edit, or remove educational programmes</p>
              </a>
              <a href="/admin/centres" className="p-4 border rounded-md hover-elevate" data-testid="link-manage-centres">
                <MapPin className="h-5 w-5 mb-2 text-chart-2" />
                <h3 className="font-medium">Manage Centres</h3>
                <p className="text-sm text-muted-foreground">Update learning centre information</p>
              </a>
              <a href="/admin/vacancies" className="p-4 border rounded-md hover-elevate" data-testid="link-manage-vacancies">
                <Briefcase className="h-5 w-5 mb-2 text-chart-3" />
                <h3 className="font-medium">Manage Vacancies</h3>
                <p className="text-sm text-muted-foreground">Post and manage job openings</p>
              </a>
              <a href="/admin/students" className="p-4 border rounded-md hover-elevate" data-testid="link-view-students">
                <GraduationCap className="h-5 w-5 mb-2 text-primary" />
                <h3 className="font-medium">Student Registrations</h3>
                <p className="text-sm text-muted-foreground">Review and process student applications</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
