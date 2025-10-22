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
