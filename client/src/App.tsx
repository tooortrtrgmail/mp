import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Centres from "@/pages/Centres";
import Programmes from "@/pages/Programmes";
import Careers from "@/pages/Careers";
import Procurement from "@/pages/Procurement";
import Contact from "@/pages/Contact";
import Enrol from "@/pages/Enrol";
import Login from "@/pages/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import ProgrammesManagement from "@/pages/admin/ProgrammesManagement";
import CentresManagement from "@/pages/admin/CentresManagement";
import VacanciesManagement from "@/pages/admin/VacanciesManagement";
import TendersManagement from "@/pages/admin/TendersManagement";
import StudentRegistrations from "@/pages/admin/StudentRegistrations";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/centres" component={Centres} />
      <Route path="/programmes" component={Programmes} />
      <Route path="/careers" component={Careers} />
      <Route path="/procurement" component={Procurement} />
      <Route path="/contact" component={Contact} />
      <Route path="/enrol" component={Enrol} />
      <Route path="/login" component={Login} />
      
      {/* Admin Routes */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/programmes" component={ProgrammesManagement} />
      <Route path="/admin/centres" component={CentresManagement} />
      <Route path="/admin/vacancies" component={VacanciesManagement} />
      <Route path="/admin/tenders" component={TendersManagement} />
      <Route path="/admin/students" component={StudentRegistrations} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
