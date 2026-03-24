import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Shield } from "lucide-react";

const sections = [
  {
    title: "1. Collecte des données",
    content: `Focus collecte uniquement les informations nécessaires au bon fonctionnement de l'application : nom, prénom, adresse e-mail et photo de profil fournis lors de l'authentification. Aucune donnée n'est collectée à votre insu.`,
  },
  {
    title: "2. Utilisation des données",
    content: `Vos données personnelles sont utilisées exclusivement pour personnaliser votre expérience dans l'application (affichage de votre nom, gestion de vos tâches et événements). Elles ne sont jamais revendues ni partagées avec des tiers à des fins commerciales.`,
  },
  {
    title: "3. Stockage et sécurité",
    content: `Vos données sont stockées dans une base de données sécurisée. Les sessions sont gérées via des cookies HttpOnly et des protocoles d'authentification modernes (OpenID Connect / PKCE). Nous mettons tout en œuvre pour protéger vos informations contre tout accès non autorisé.`,
  },
  {
    title: "4. Conservation des données",
    content: `Vos données sont conservées aussi longtemps que votre compte est actif. Vous pouvez à tout moment modifier vos informations depuis la page « Mon Profil ». En cas de suppression de compte, vos données sont effacées de nos systèmes dans un délai raisonnable.`,
  },
  {
    title: "5. Cookies",
    content: `Focus utilise des cookies de session strictement nécessaires au fonctionnement de l'authentification. Aucun cookie publicitaire ou de traçage tiers n'est déposé sur votre appareil.`,
  },
  {
    title: "6. Vos droits",
    content: `Conformément aux réglementations applicables en matière de protection des données, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles. Pour exercer ces droits, contactez le propriétaire de l'application : Arkan.`,
  },
  {
    title: "7. Modifications",
    content: `Cette politique de confidentialité peut être mise à jour à tout moment. Les modifications importantes vous seront notifiées via l'application. La date de dernière mise à jour est indiquée en bas de cette page.`,
  },
];

export default function PrivacyPage() {
  return (
    <Layout title="Politique de confidentialité">
      <div className="max-w-3xl mx-auto space-y-6">

        <Link href="/a-propos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Retour à À propos
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground">Politique de confidentialité</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Dernière mise à jour : janvier 2026</p>
          </div>
        </div>

        <Card className="rounded-2xl border-border shadow-sm">
          <CardContent className="p-8">
            <p className="text-muted-foreground leading-relaxed mb-8">
              La présente politique de confidentialité décrit la manière dont <strong className="text-foreground">Arkan.</strong>, propriétaire de l'application <strong className="text-foreground">Focus</strong>, collecte, utilise et protège vos données personnelles lorsque vous utilisez cette application.
            </p>

            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section.title}>
                  <h3 className="font-display font-semibold text-base text-foreground mb-2">{section.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{section.content}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground pb-4">
          © {new Date().getFullYear()} Arkan. — Focus, tous droits réservés.
        </p>
      </div>
    </Layout>
  );
}
