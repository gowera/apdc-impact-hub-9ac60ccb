import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, FileText, Award } from "lucide-react";

const About = () => {
  const milestones = [
    {
      year: "2018",
      title: "Création de l'APDC",
      description: "Fondation le 10 mars 2018 à Fizi Centre, Sud-Kivu",
    },
    {
      year: "2024",
      title: "Reconnaissance Officielle",
      description: "Obtention du certificat de dépôt et autorisation provisoire de fonctionnement",
    },
    {
      year: "Aujourd'hui",
      title: "Impact Continu",
      description: "Plus de 50,000 bénéficiaires et 200+ projets réalisés",
    },
  ];

  const values = [
    {
      title: "Intégrité",
      description: "Nous agissons avec transparence et honnêteté dans toutes nos actions.",
    },
    {
      title: "Compassion",
      description: "Nous plaçons l'humain au cœur de nos interventions.",
    },
    {
      title: "Excellence",
      description: "Nous visons l'excellence dans tous nos programmes et projets.",
    },
    {
      title: "Collaboration",
      description: "Nous travaillons en partenariat avec les communautés locales.",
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
              À Propos de l'APDC
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Depuis 2018, nous œuvrons pour la paix et le développement durable dans l'est de la République démocratique du Congo.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="animate-fade-in-left">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Notre Mission</h2>
                <p className="text-muted-foreground">
                  Promouvoir la paix, les droits humains et le développement communautaire durable 
                  à travers des interventions ciblées dans les domaines de l'éducation, la santé, 
                  la protection, et l'autonomisation économique des populations vulnérables du Sud-Kivu.
                </p>
              </CardContent>
            </Card>

            <Card className="animate-fade-in-right">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Notre Vision</h2>
                <p className="text-muted-foreground">
                  Une société pacifique où chaque individu, particulièrement les femmes et les enfants, 
                  jouit pleinement de ses droits fondamentaux et a accès aux services essentiels pour 
                  s'épanouir dans un environnement sûr et digne.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Notre Parcours
            </h2>
            <p className="text-lg text-muted-foreground">
              Les moments clés de notre histoire
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 mb-8 animate-fade-in">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {milestone.year}
                  </div>
                </div>
                <Card className="flex-grow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Recognition */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Reconnaissance Légale
            </h2>
            <p className="text-lg text-muted-foreground">
              APDC est officiellement reconnue par le gouvernement de la RDC
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center animate-fade-in">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-primary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Certificat de Dépôt</h3>
                <p className="text-sm text-muted-foreground">
                  N° JUST.112/DP/SKV/CA/8060/2024
                </p>
              </CardContent>
            </Card>

            <Card className="text-center animate-fade-in">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-secondary" size={32} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Décret Provincial</h3>
                <p className="text-sm text-muted-foreground">
                  N° 024/118/GP/SK du 5 mars 2024
                </p>
              </CardContent>
            </Card>

            <Card className="text-center animate-fade-in">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-accent" size={32} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Acte Notarié</h3>
                <p className="text-sm text-muted-foreground">
                  N° 10439 - Statuts légalisés
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos Valeurs
            </h2>
            <p className="text-lg text-muted-foreground">
              Les principes qui guident notre action
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="text-center animate-fade-in hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
