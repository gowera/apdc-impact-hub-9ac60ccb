import { Heart, Users, GraduationCap, HandHeart, Droplet, Shield } from "lucide-react";
import Navigation from "@/components/Navigation";
import HeroSlider from "@/components/HeroSlider";
import Footer from "@/components/Footer";
import BlogPreview from "@/components/BlogPreview";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NavLink } from "@/components/NavLink";

const Home = () => {
  const stats = [
    { value: "10+", label: "Années d'Expérience" },
    { value: "50K+", label: "Bénéficiaires" },
    { value: "200+", label: "Projets Réalisés" },
    { value: "15+", label: "Partenaires" },
  ];

  const programs = [
    {
      icon: Shield,
      title: "Paix et Réconciliation",
      description: "Promouvoir la paix, la cohésion sociale et la réconciliation entre les communautés.",
    },
    {
      icon: Heart,
      title: "Protection",
      description: "Protection des enfants, des femmes et lutte contre les violences basées sur le genre.",
    },
    {
      icon: GraduationCap,
      title: "Éducation",
      description: "Améliorer l'accès à une éducation de qualité pour tous les enfants de la région.",
    },
    {
      icon: Droplet,
      title: "WASH",
      description: "Eau, hygiène et assainissement pour des communautés plus saines.",
    },
    {
      icon: Users,
      title: "Autonomisation",
      description: "Activités génératrices de revenus pour les jeunes et les femmes.",
    },
    {
      icon: HandHeart,
      title: "Aide d'Urgence",
      description: "Réponse rapide aux crises humanitaires et assistance aux populations vulnérables.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Slider */}
      <div className="mt-[4.5rem]">
        <HeroSlider />
      </div>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Qui Sommes-Nous ?
            </h2>
            <p className="text-lg text-muted-foreground">
              Actions pour la paix et le développement communautaire (APDC) est une organisation non gouvernementale 
              qui œuvre depuis 2018 dans l'est de la République démocratique du Congo pour un avenir meilleur.
            </p>
          </div>
          <div className="text-center">
            <NavLink to="/about">
              <Button size="lg" variant="outline">
                En Savoir Plus
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos Domaines d'Intervention
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nous intervenons dans plusieurs domaines clés pour améliorer la vie des communautés du Sud-Kivu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <program.icon className="text-primary" size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {program.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <NavLink to="/programs">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Découvrir Tous Nos Programmes
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
...
      </section>

      {/* Blog Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dernières Actualités
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Restez informé de nos dernières actions et nouvelles sur le terrain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Blog posts will be loaded here dynamically */}
            <BlogPreview />
          </div>

          <div className="text-center">
            <NavLink to="/blog">
              <Button size="lg" variant="outline">
                Voir Tous les Articles
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
