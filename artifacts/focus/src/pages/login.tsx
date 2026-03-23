import { useAuth } from "@workspace/replit-auth-web";
import { CheckSquare, LayoutGrid, Calendar, BarChart2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: CheckSquare, label: "Gestion de tâches", desc: "Créez, modifiez et suivez vos tâches" },
  { icon: LayoutGrid, label: "Matrice d'Eisenhower", desc: "Priorisez selon urgence et importance" },
  { icon: Calendar, label: "Calendrier intégré", desc: "Vues jour, semaine et mois" },
  { icon: BarChart2, label: "Rapports & statistiques", desc: "Analysez votre productivité" },
];

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex w-1/2 bg-primary flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white font-bold text-xl shadow-lg">
            F
          </div>
          <span className="text-white font-display font-bold text-2xl">Focus</span>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-white font-display font-bold text-4xl leading-tight mb-3">
              Gérez vos tâches avec clarté.
            </h1>
            <p className="text-white/60 text-lg">
              Un outil stratégique pour organiser votre temps et atteindre vos objectifs.
            </p>
          </div>

          <div className="space-y-4">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{label}</p>
                  <p className="text-white/50 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/30 text-sm">© 2026 Focus — Gestionnaire de tâches</p>
      </div>

      {/* Right panel — login */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">
              F
            </div>
            <span className="text-primary font-display font-bold text-2xl">Focus</span>
          </div>

          <div>
            <h2 className="font-display font-bold text-3xl text-foreground">Bienvenue</h2>
            <p className="text-muted-foreground mt-2">Connectez-vous pour accéder à votre espace Focus.</p>
          </div>

          <div className="space-y-4">
            <Button
              onClick={login}
              className="w-full h-12 bg-accent hover:bg-accent/90 text-white rounded-xl font-semibold text-base shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
            >
              Se connecter
              <ArrowRight className="w-5 h-5" />
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              En vous connectant, vous acceptez d'utiliser cette application de façon personnelle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
