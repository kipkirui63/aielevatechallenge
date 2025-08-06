import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SummitRegistration from "@/pages/summit-registration";
import RegistrationSuccess from "@/pages/registration-success";
import VipUpgrade from "@/pages/vip-upgrade";
import VipSuccess from "@/pages/vip-success";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={SummitRegistration} />
      <Route path="/registration-success" component={RegistrationSuccess} />
      <Route path="/vip-upgrade" component={VipUpgrade} />
      <Route path="/vip-success" component={VipSuccess} />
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
