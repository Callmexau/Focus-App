import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  Home, 
  CheckSquare, 
  LayoutGrid, 
  Calendar, 
  BarChart2, 
  Menu,
  LogOut,
  Sun,
  Moon,
  UserCircle,
  Info
} from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";
import { useTheme } from "@/contexts/theme-context";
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
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const initials = [user?.firstName, user?.lastName]
    .filter(Boolean)
    .map((n) => n![0].toUpperCase())
    .join("") || "?";

  const displayName = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Utilisateur";

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="p-6 flex items-center space-x-3 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl shadow-lg shadow-accent/20">
          F
        </div>
        <span className="font-display font-bold text-2xl tracking-tight">Focus</span>
      </div>
      
      {/* Nav links */}
      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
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

        <div className="px-3 mt-5 mb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
          Compte
        </div>
        <Link
          href="/profil"
          className={cn(
            "flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden",
            location === "/profil"
              ? "bg-accent text-accent-foreground font-medium shadow-md shadow-accent/20"
              : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          )}
        >
          <UserCircle className={cn("w-5 h-5 transition-transform", location === "/profil" ? "scale-110" : "group-hover:scale-110")} />
          <span>Mon Profil</span>
          {location === "/profil" && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
          )}
        </Link>

        <Link
          href="/a-propos"
          className={cn(
            "flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden",
            location === "/a-propos"
              ? "bg-accent text-accent-foreground font-medium shadow-md shadow-accent/20"
              : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          )}
        >
          <Info className={cn("w-5 h-5 transition-transform", location === "/a-propos" ? "scale-110" : "group-hover:scale-110")} />
          <span>À propos</span>
          {location === "/a-propos" && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
          )}
        </Link>
      </div>
      
      {/* Bottom: theme toggle + user + logout */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-all duration-200 text-sm"
          aria-label="Changer le thème"
        >
          {theme === "dark" ? (
            <>
              <Sun className="w-4 h-4 flex-shrink-0 text-accent" />
              <span>Mode clair</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 flex-shrink-0 text-accent" />
              <span>Mode sombre</span>
            </>
          )}
        </button>

        {/* User info */}
        <div className="flex items-center gap-3 px-2 py-2">
          {user?.profileImageUrl ? (
            <img
              src={user.profileImageUrl}
              alt={displayName}
              className="w-9 h-9 rounded-full object-cover border-2 border-sidebar-border flex-shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-sidebar-accent flex items-center justify-center border-2 border-sidebar-border flex-shrink-0">
              <span className="font-semibold text-sm">{initials}</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{displayName}</p>
            {user?.email && (
              <p className="text-xs text-sidebar-foreground/50 truncate">{user.email}</p>
            )}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-all duration-200 text-sm"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          <span>Se déconnecter</span>
        </button>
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
        <header className="h-16 px-4 sm:px-8 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between shadow-sm">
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
            <h1 className="text-xl font-bold text-foreground font-display hidden sm:block">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {actions}
            {/* Theme toggle in header on mobile */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="md:hidden rounded-full"
              aria-label="Changer le thème"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-accent" />
              ) : (
                <Moon className="w-4 h-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </header>

        {/* Mobile Title */}
        <div className="sm:hidden px-4 pt-5 pb-2">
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
