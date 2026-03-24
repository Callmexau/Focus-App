import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { CheckSquare, LayoutGrid, Calendar, BarChart2, Shield, Code2, FileText, Lock, Mail } from "lucide-react";

const features = [
  { icon: CheckSquare, label: "Gestion de tâches", desc: "Créez, organisez et suivez vos tâches avec priorités, statuts et progression." },
  { icon: LayoutGrid, label: "Matrice d'Eisenhower", desc: "Priorisez stratégiquement selon l'urgence et l'importance de chaque tâche." },
  { icon: Calendar, label: "Calendrier intégré", desc: "Visualisez votre planning en vue jour, semaine ou mois." },
  { icon: BarChart2, label: "Rapports & statistiques", desc: "Analysez votre productivité et suivez votre taux de complétion." },
];

export default function AboutPage() {
  return (
    <Layout title="À propos">
      <div className="max-w-3xl mx-auto space-y-10">

        {/* Hero */}
        <div className="flex flex-col items-center text-center space-y-4 py-6">
          <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/20">
            <span className="text-primary-foreground font-display font-bold text-4xl">F</span>
          </div>
          <div>
            <h2 className="font-display font-bold text-4xl text-foreground">Focus</h2>
            <p className="text-muted-foreground mt-2 text-lg">
              Votre outil de gestion de tâches stratégique
            </p>
          </div>
        </div>

        {/* Description */}
        <Card className="rounded-2xl border-border shadow-sm">
          <CardContent className="p-8 space-y-4">
            <h3 className="font-display font-bold text-xl text-foreground">Qu'est-ce que Focus ?</h3>
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Focus</strong> est une application de gestion de tâches conçue pour vous aider à organiser votre temps, clarifier vos priorités et atteindre vos objectifs avec méthode. En s'appuyant sur la <strong className="text-foreground">Matrice d'Eisenhower</strong>, Focus vous permet de distinguer l'urgent de l'important et de concentrer votre énergie là où elle compte vraiment.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Que vous gériez des projets personnels ou professionnels, Focus vous offre une vue claire de votre charge de travail, de vos échéances et de votre progression — le tout dans une interface élégante et intuitive.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <div>
          <h3 className="font-display font-bold text-xl text-foreground mb-4">Fonctionnalités principales</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, label, desc }) => (
              <Card key={label} className="rounded-2xl border-border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{label}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Ownership & Credits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="rounded-2xl border-border shadow-sm">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Propriétaire</p>
                <p className="font-display font-bold text-lg text-foreground">Arkan.</p>
                <p className="text-sm text-muted-foreground mt-0.5">Tous droits réservés</p>
                <Link href="/arkan">
                  <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-primary hover:text-accent transition-colors">
                    En savoir plus →
                  </span>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border shadow-sm">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Code2 className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Développeur</p>
                <p className="font-display font-bold text-lg text-foreground">Exaucé Jackson L.</p>
                <p className="text-sm text-muted-foreground mt-0.5">Conception & développement</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact */}
        <a href="mailto:exaucejacksonl@gmail.com">
          <Card className="rounded-2xl border-border shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-200 cursor-pointer group">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 shadow-md shadow-accent/20 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground">Nous contacter</p>
                <p className="text-xs text-muted-foreground mt-1">Cliquez pour envoyer un e-mail</p>
              </div>
            </CardContent>
          </Card>
        </a>

        {/* Legal links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/confidentialite">
            <Card className="rounded-2xl border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Politique de confidentialité</p>
                  <p className="text-sm text-muted-foreground mt-0.5">Gestion de vos données personnelles</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/conditions">
            <Card className="rounded-2xl border-border shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Conditions d'utilisation</p>
                  <p className="text-sm text-muted-foreground mt-0.5">Règles et engagements d'utilisation</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <p className="text-center text-xs text-muted-foreground pb-4">
          © {new Date().getFullYear()} Arkan. — Focus, tous droits réservés.
        </p>
      </div>
    </Layout>
  );
}
