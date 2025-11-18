import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Copy, CheckCircle, Phone, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Donate = () => {
  const { toast } = useToast();
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  const paymentMethods = [
    {
      name: "M-Pesa",
      icon: Phone,
      number: "+243823874963",
      color: "primary",
      description: "Envoyez votre don via M-Pesa",
    },
    {
      name: "Airtel Money",
      icon: Smartphone,
      number: "+243975365912",
      color: "secondary",
      description: "Envoyez votre don via Airtel Money",
    },
  ];

  const copyToClipboard = (number: string, method: string) => {
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    toast({
      title: "Numéro copié !",
      description: `Le numéro ${method} a été copié dans le presse-papier.`,
    });
    setTimeout(() => setCopiedNumber(null), 3000);
  };

  const impactAreas = [
    {
      title: "Éducation",
      description: "Scolarisation d'enfants vulnérables",
      amount: "50$",
    },
    {
      title: "Santé",
      description: "Soins médicaux pour une famille",
      amount: "100$",
    },
    {
      title: "Nutrition",
      description: "Alimentation d'urgence pour 10 enfants",
      amount: "75$",
    },
    {
      title: "Eau Potable",
      description: "Construction d'un point d'eau",
      amount: "500$",
    },
    {
      title: "Formation",
      description: "Formation professionnelle pour 5 jeunes",
      amount: "200$",
    },
    {
      title: "Abri",
      description: "Construction d'un abri d'urgence",
      amount: "300$",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Heart size={64} className="mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Faire un Don
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              Votre générosité transforme des vies. Chaque contribution, quelle que soit sa taille, 
              fait une différence significative dans la vie des communautés du Sud-Kivu.
            </p>
          </div>
        </div>
      </section>

      {/* Why Donate */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Pourquoi Faire un Don ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vos dons nous permettent de continuer notre mission et d'étendre notre impact 
              dans les communautés les plus vulnérables.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            <Card className="text-center animate-fade-in hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
                <p className="text-muted-foreground">Bénéficiaires en 2023</p>
              </CardContent>
            </Card>
            <Card className="text-center animate-fade-in hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-secondary mb-2">200+</div>
                <p className="text-muted-foreground">Projets réalisés</p>
              </CardContent>
            </Card>
            <Card className="text-center animate-fade-in hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-accent mb-2">12</div>
                <p className="text-muted-foreground">Domaines d'intervention</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comment Faire un Don
            </h2>
            <p className="text-lg text-muted-foreground">
              Choisissez votre méthode de paiement préférée
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {paymentMethods.map((method, index) => (
              <Card key={index} className="animate-fade-in hover:shadow-xl transition-all">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 bg-${method.color}/10 rounded-full flex items-center justify-center mb-4`}>
                    <method.icon className={`text-${method.color}`} size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {method.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {method.description}
                  </p>
                  <div className="bg-background rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-mono font-semibold text-foreground">
                        {method.number}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(method.number, method.name)}
                        className="ml-2"
                      >
                        {copiedNumber === method.number ? (
                          <CheckCircle size={20} className="text-green-500" />
                        ) : (
                          <Copy size={20} />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <ol className="list-decimal list-inside space-y-2">
                      <li>Composez le numéro ci-dessus depuis votre téléphone</li>
                      <li>Entrez le montant de votre don</li>
                      <li>Confirmez la transaction</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Examples */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Votre Don en Action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez comment votre générosité peut transformer concrètement des vies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {impactAreas.map((area, index) => (
              <Card key={index} className="animate-fade-in hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-foreground">
                      {area.title}
                    </h3>
                    <span className="text-xl font-bold text-primary">
                      {area.amount}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Thank You Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto animate-fade-in">
            <Heart size={48} className="mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Merci Pour Votre Soutien
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Chaque don compte et contribue à bâtir un avenir meilleur pour les communautés 
              du Sud-Kivu. Ensemble, nous faisons la différence !
            </p>
            <p className="text-sm text-muted-foreground">
              Pour toute question concernant les dons, contactez-nous à{" "}
              <a href="mailto:apdcrdcongo@gmail.com" className="text-primary hover:underline">
                apdcrdcongo@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Donate;
