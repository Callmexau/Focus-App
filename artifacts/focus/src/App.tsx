import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@workspace/replit-auth-web";
import { ThemeProvider } from "@/contexts/theme-context";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import TasksPage from "@/pages/tasks";
import MatrixPage from "@/pages/matrix";
import CalendarPage from "@/pages/calendar";
import ReportsPage from "@/pages/reports";
import ProfilePage from "@/pages/profile";
import AboutPage from "@/pages/about";
import ArkanPage from "@/pages/arkan";
import PrivacyPage from "@/pages/privacy";
import TermsPage from "@/pages/terms";
import LoginPage from "@/pages/login";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/taches" component={TasksPage} />
      <Route path="/matrice" component={MatrixPage} />
      <Route path="/calendrier" component={CalendarPage} />
      <Route path="/rapports" component={ReportsPage} />
      <Route path="/profil" component={ProfilePage} />
      <Route path="/a-propos" component={AboutPage} />
      <Route path="/arkan" component={ArkanPage} />
      <Route path="/confidentialite" component={PrivacyPage} />
      <Route path="/conditions" component={TermsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AuthGate() {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-2xl mx-auto animate-pulse">
            F
          </div>
          <p className="text-muted-foreground text-sm">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthGate />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
