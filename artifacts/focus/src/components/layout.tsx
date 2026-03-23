import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  Home, 
  CheckSquare, 
  LayoutGrid, 
  Calendar, 
  BarChart2, 
  Menu,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface LayoutProps {
  children: ReactNode;
  title: string;
  actions?: ReactNode;
}

const navItems = [
  { href: "/", label: "Tableau de bord", icon: Home },
  { href: "/taches", label: "Tâches", icon: CheckSquare },
  { href: "/matrice", label: "Matrice d'Eisenhower", icon: LayoutGrid },
  { href: "/calendrier", label: "Calendrier", icon: Calendar },
  { href: "/rapports", label: "Rapports", icon: BarChart2 },
];

export function Layout({ children, title, actions }: LayoutProps) {
  const [location] = useLocation();

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-6 flex items-center space-x-3 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl shadow-lg shadow-accent/20">
          F
        </div>
        <span className="font-display font-bold text-2xl tracking-tight">Focus</span>
      </div>
      
      <div className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
          Menu Principal
        </div>
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden",
                isActive 
                  ? "bg-accent text-accent-foreground font-medium shadow-md shadow-accent/20" 
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-transform", isActive ? "scale-110" : "group-hover:scale-110")} />
              <span>{item.label}</span>
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
              )}
            </Link>
          );
        })}
      </div>
      
      <div className="p-6 border-t border-sidebar-border">
        <div className="flex items-center space-x-3 px-3 py-2">
          <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center border-2 border-sidebar-border">
            <span className="font-medium text-sm">JD</span>
          </div>
          <div>
            <p className="text-sm font-medium">Jean Dupont</p>
            <p className="text-xs text-sidebar-foreground/60">jean@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 shrink-0 h-screen sticky top-0 z-20 shadow-xl">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 px-4 sm:px-8 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72 border-r-0">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <h1 className="text-2xl font-bold text-foreground font-display hidden sm:block">
              {title}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            {actions}
            <Button variant="outline" size="icon" className="rounded-full relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent rounded-full border-2 border-background" />
            </Button>
          </div>
        </header>

        {/* Mobile Title (visible only on small screens) */}
        <div className="sm:hidden px-4 pt-6 pb-2">
          <h1 className="text-2xl font-bold text-foreground font-display">
            {title}
          </h1>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-8 overflow-x-hidden animate-in fade-in duration-300">
          {children}
        </div>
      </main>
    </div>
  );
}
