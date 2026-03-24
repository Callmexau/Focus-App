import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Globe, Smartphone, Monitor, Code2, Lightbulb, Users, MapPin } from "lucide-react";

const services = [
  { icon: Globe, label: "Applications web", desc: "Développement d'applications web modernes, réactives et performantes." },
  { icon: Smartphone, label: "Applications mobiles", desc: "Conception d'applications iOS et Android natives ou cross-platform." },
  { icon: Monitor, label: "Applications desktop", desc: "Création de logiciels desktop robustes pour Windows." },
  { icon: Globe, label: "Sites web", desc: "Création de sites vitrines, institutionnels et e-commerce sur mesure." },
  { icon: Lightbulb, label: "Produits digitaux propres", desc: "Arkan conçoit et développe ses propres solutions digitales, comme Focus." },
  { icon: Code2, label: "Solutions digitales sur mesure", desc: "Tout projet numérique adapté aux besoins spécifiques de chaque client." },
];

const values = [
  { icon: Lightbulb, label: "Innovation", desc: "Nous adoptons les technologies les plus récentes pour des solutions à la pointe." },
  { icon: Users, label: "Collaboration", desc: "Chaque projet est mené en étroite collaboration avec nos clients." },
  { icon: Code2, label: "Excellence technique", desc: "Qualité du code, performance et maintenabilité au cœur de chaque livrable." },
];

export default function ArkanPage() {
  return (
    <Layout title="Arkan.">
      <div className="max-w-3xl mx-auto space-y-8">

        <Link href="/a-propos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Retour à À propos
        </Link>

        {/* Hero */}
        <div className="flex flex-col items-center text-center space-y-4 py-6">
          <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/20">
            <span className="text-primary-foreground font-display font-bold text-4xl">A</span>
          </div>
          <div>
            <h2 className="font-display font-bold text-4xl text-foreground">Arkan.</h2>
            <p className="text-muted-foreground mt-2 text-lg">Solutions digitales — Fondée en décembre 2025</p>
            <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground mt-1">
              <MapPin className="w-3.5 h-3.5" /> Burkina Faso
            </p>
          </div>
        </div>

        {/* Presentation */}
        <Card className="rounded-2xl border-border shadow-sm">
          <CardContent className="p-8 space-y-4">
            <h3 className="font-display font-bold text-xl text-foreground">Qui sommes-nous ?</h3>
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Arkan.</strong> est une entreprise technologique fondée en <strong className="text-foreground">décembre 2025</strong> par <strong className="text-foreground">Exaucé Jackson L.</strong> Née d'une vision claire : rendre le numérique accessible, fonctionnel et élégant pour tous.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Spécialisée dans la <strong className="text-foreground">création et le développement de solutions digitales</strong>, Arkan. accompagne ses clients dans la conception et la réalisation de leurs projets numériques — des applications mobiles aux logiciels desktop Windows en passant par les applications web et les sites internet.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Au-delà des projets clients, Arkan. conçoit et commercialise ses <strong className="text-foreground">propres produits digitaux</strong>. Focus, l'application que vous utilisez en ce moment, en est l'exemple concret : une solution née de la vision d'Arkan. pour répondre à un besoin réel.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Basée au <strong className="text-foreground">Burkina Faso</strong>, Arkan. porte l'ambition d'un numérique local de qualité, pensé avec soin et livré avec excellence.
            </p>
          </CardContent>
        </Card>

        {/* Services */}
        <div>
          <h3 className="font-display font-bold text-xl text-foreground mb-4">Nos domaines d'expertise</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map(({ icon: Icon, label, desc }) => (
              <Card key={label} className="rounded-2xl border-border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5 flex items-start gap-4">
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

        {/* Values */}
        <div>
          <h3 className="font-display font-bold text-xl text-foreground mb-4">Nos valeurs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {values.map(({ icon: Icon, label, desc }) => (
              <Card key={label} className="rounded-2xl border-border shadow-sm text-center">
                <CardContent className="p-6 flex flex-col items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Founder */}
        <Card className="rounded-2xl border-border shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Fondateur</p>
              <p className="font-display font-bold text-lg text-foreground">Exaucé Jackson L.</p>
              <p className="text-sm text-muted-foreground">Fondateur & Développeur principal — depuis décembre 2025</p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground pb-4">
          © {new Date().getFullYear()} Arkan. — Tous droits réservés.
        </p>
      </div>
    </Layout>
  );
}
