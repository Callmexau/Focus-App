import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, FileText } from "lucide-react";

const sections = [
  {
    title: "1. Acceptation des conditions",
    content: `En accédant à l'application Focus et en l'utilisant, vous acceptez sans réserve les présentes conditions générales d'utilisation. Si vous n'acceptez pas ces conditions, vous ne devez pas utiliser l'application.`,
  },
  {
    title: "2. Description du service",
    content: `Focus est une application de gestion de tâches permettant d'organiser, prioriser et suivre des tâches personnelles ou professionnelles. L'application est fournie « en l'état », sans garantie d'aucune sorte quant à sa disponibilité continue ou à l'absence d'erreurs.`,
  },
  {
    title: "3. Accès et compte utilisateur",
    content: `L'accès à Focus nécessite une authentification. Vous êtes responsable de la confidentialité de vos informations d'identification et de toutes les activités effectuées sous votre compte. Tout usage frauduleux doit être signalé immédiatement au propriétaire de l'application.`,
  },
  {
    title: "4. Utilisation acceptable",
    content: `Vous vous engagez à utiliser Focus uniquement à des fins licites et personnelles. Il est interdit d'utiliser l'application pour stocker, transmettre ou partager des contenus illégaux, diffamatoires, ou portant atteinte aux droits de tiers.`,
  },
  {
    title: "5. Propriété intellectuelle",
    content: `L'ensemble des éléments constituant l'application Focus (interface, code source, graphismes, logo) est la propriété exclusive de Arkan. Toute reproduction, distribution ou modification sans autorisation expresse est strictement interdite.`,
  },
  {
    title: "6. Données utilisateur",
    content: `Les données que vous saisissez dans Focus (tâches, événements, informations de profil) vous appartiennent. Arkan. s'engage à ne pas les exploiter à des fins autres que le fonctionnement de l'application. Consultez la Politique de confidentialité pour plus de détails.`,
  },
  {
    title: "7. Limitation de responsabilité",
    content: `Arkan. ne pourra être tenu responsable des pertes de données, interruptions de service ou préjudices indirects résultant de l'utilisation ou de l'impossibilité d'utiliser l'application Focus. L'utilisation de l'application se fait sous votre entière responsabilité.`,
  },
  {
    title: "8. Modifications des conditions",
    content: `Arkan. se réserve le droit de modifier les présentes conditions à tout moment. Les modifications entrent en vigueur dès leur publication dans l'application. Il vous appartient de les consulter régulièrement. La poursuite de l'utilisation de l'application vaut acceptation des conditions modifiées.`,
  },
  {
    title: "9. Droit applicable",
    content: `Les présentes conditions sont régies par le droit applicable au lieu d'établissement d'Arkan. Tout litige relatif à l'interprétation ou à l'exécution des présentes sera soumis aux juridictions compétentes.`,
  },
];

export default function TermsPage() {
  return (
    <Layout title="Conditions d'utilisation">
      <div className="max-w-3xl mx-auto space-y-6">

        <Link href="/a-propos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Retour à À propos
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground">Conditions d'utilisation</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Dernière mise à jour : janvier 2026</p>
          </div>
        </div>

        <Card className="rounded-2xl border-border shadow-sm">
          <CardContent className="p-8">
            <p className="text-muted-foreground leading-relaxed mb-8">
              Les présentes conditions générales d'utilisation régissent l'accès et l'utilisation de l'application <strong className="text-foreground">Focus</strong>, propriété de <strong className="text-foreground">Arkan.</strong> Veuillez les lire attentivement avant d'utiliser le service.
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
