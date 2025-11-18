import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Shield, Heart, GraduationCap, Droplet, Wheat, HandHeart, 
  Home, Users, MessageSquare, Stethoscope, BadgeDollarSign 
} from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: Shield,
      title: "Paix et Réconciliation",
      description: "Nous travaillons à la consolidation de la paix en facilitant le dialogue intercommunautaire et en promouvant la cohésion sociale.",
      activities: [
        "Médiation et résolution de conflits",
        "Dialogue intercommunautaire",
        "Sensibilisation à la coexistence pacifique",
        "Formation en consolidation de la paix"
      ],
      color: "primary"
    },
    {
      icon: MessageSquare,
      title: "Droits Humains",
      description: "Promotion et protection des droits fondamentaux de tous, avec une attention particulière aux groupes vulnérables.",
      activities: [
        "Sensibilisation aux droits humains",
        "Assistance juridique",
        "Plaidoyer pour les droits des populations",
        "Documentation des violations"
      ],
      color: "secondary"
    },
    {
      icon: Heart,
      title: "Protection de l'Enfant",
      description: "Nous protégeons les enfants contre toutes formes d'abus, d'exploitation et de violence.",
      activities: [
        "Prévention des violences sur enfants",
        "Réintégration familiale",
        "Soutien psychosocial",
        "Espaces amis des enfants"
      ],
      color: "accent"
    },
    {
      icon: Users,
      title: "Protection des Femmes",
      description: "Lutte contre les violences basées sur le genre et autonomisation des femmes.",
      activities: [
        "Prévention des VBG",
        "Prise en charge holistique des survivantes",
        "Groupes de parole et soutien psychologique",
        "Renforcement économique des femmes"
      ],
      color: "primary"
    },
    {
      icon: GraduationCap,
      title: "Éducation",
      description: "Amélioration de l'accès et de la qualité de l'éducation pour tous les enfants.",
      activities: [
        "Construction et réhabilitation d'écoles",
        "Formation des enseignants",
        "Distribution de matériel scolaire",
        "Programmes d'alphabétisation"
      ],
      color: "secondary"
    },
    {
      icon: Stethoscope,
      title: "Santé et Nutrition",
      description: "Promotion de la santé communautaire et amélioration de l'état nutritionnel des populations.",
      activities: [
        "Campagnes de sensibilisation sanitaire",
        "Distribution de kits médicaux",
        "Programme de nutrition infantile",
        "Formation en premiers secours"
      ],
      color: "accent"
    },
    {
      icon: Droplet,
      title: "Eau, Hygiène et Assainissement (WASH)",
      description: "Accès à l'eau potable et promotion des bonnes pratiques d'hygiène.",
      activities: [
        "Construction de points d'eau",
        "Installation de latrines",
        "Sensibilisation à l'hygiène",
        "Gestion de déchets"
      ],
      color: "primary"
    },
    {
      icon: Home,
      title: "Infrastructures et Communication",
      description: "Développement des infrastructures communautaires essentielles.",
      activities: [
        "Construction de centres communautaires",
        "Réhabilitation de routes",
        "Installation de systèmes de communication",
        "Électrification rurale"
      ],
      color: "secondary"
    },
    {
      icon: Wheat,
      title: "Sécurité Alimentaire",
      description: "Renforcement de la résilience des communautés à travers l'agriculture et l'élevage.",
      activities: [
        "Distribution de semences et outils",
        "Formation en techniques agricoles modernes",
        "Appui à l'élevage",
        "Création de coopératives agricoles"
      ],
      color: "accent"
    },
    {
      icon: BadgeDollarSign,
      title: "Activités Génératrices de Revenus",
      description: "Autonomisation économique des jeunes et des femmes.",
      activities: [
        "Formation professionnelle",
        "Microfinance et épargne",
        "Appui à l'entrepreneuriat",
        "Création de groupes solidaires"
      ],
      color: "primary"
    },
    {
      icon: Home,
      title: "Abris",
      description: "Construction et réhabilitation d'abris pour les populations déplacées et vulnérables.",
      activities: [
        "Construction d'abris d'urgence",
        "Réhabilitation de logements",
        "Distribution de kits abris",
        "Programmes de logement transitoire"
      ],
      color: "secondary"
    },
    {
      icon: HandHeart,
      title: "Aide d'Urgence",
      description: "Réponse rapide aux crises humanitaires et assistance aux populations affectées.",
      activities: [
        "Distribution de vivres et non-vivres",
        "Assistance en cash",
        "Évaluation des besoins",
        "Coordination humanitaire"
      ],
      color: "accent"
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Nos Programmes
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              APDC intervient dans 12 domaines clés pour transformer les vies et construire 
              des communautés plus fortes et résilientes dans l'est de la RDC.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 animate-fade-in">
                <CardContent className="p-6">
                  <div className={`w-14 h-14 bg-${program.color}/10 rounded-lg flex items-center justify-center mb-4`}>
                    <program.icon className={`text-${program.color}`} size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {program.description}
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-foreground">Activités clés :</h4>
                    <ul className="space-y-1">
                      {program.activities.map((activity, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Rejoignez Notre Mission
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Ensemble, nous pouvons faire une différence durable dans la vie des communautés du Sud-Kivu. 
              Votre soutien compte.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="/donate">
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Soutenir Nos Programmes
                </button>
              </a>
              <a href="/contact">
                <button className="px-8 py-3 border border-border rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors font-medium">
                  Devenir Partenaire
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Programs;
