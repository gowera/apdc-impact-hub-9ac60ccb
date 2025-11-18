import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { NavLink } from "./NavLink";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
const slides = [{
  image: hero1,
  title: "Bâtir un Avenir Meilleur",
  subtitle: "Pour les communautés de l'Est du Congo",
  description: "Ensemble, nous œuvrons pour le développement durable et la paix dans la région du Sud-Kivu"
}, {
  image: hero2,
  title: "Paix et Réconciliation",
  subtitle: "Unis pour un changement durable",
  description: "Nous construisons des ponts entre les communautés pour une coexistence harmonieuse"
}, {
  image: hero3,
  title: "Autonomisation des Femmes",
  subtitle: "Créer des opportunités économiques",
  description: "Nous soutenons les femmes et les jeunes dans leurs activités génératrices de revenus"
}];
const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);
  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };
  return <div className="relative h-[calc(100vh-4.5rem)] overflow-hidden">
      {slides.map((slide, index) => <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0">
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
          </div>

          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl text-white animate-fade-in-left px-4 md:px-[50px] py-8 md:py-0">
              <p className="text-accent font-semibold mb-2 text-lg">
                {slide.subtitle}
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200 text-balance">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <NavLink to="/donate" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                    Soutenir Notre Mission
                  </Button>
                </NavLink>
                <NavLink to="/about" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary bg-transparent">
                    En Savoir Plus
                  </Button>
                </NavLink>
              </div>
            </div>
          </div>
        </div>)}

      {/* Navigation Arrows */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-white transition-all" aria-label="Previous slide">
        <ChevronLeft size={24} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-white transition-all" aria-label="Next slide">
        <ChevronRight size={24} />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => <button key={index} onClick={() => {
        setCurrentSlide(index);
        setIsAutoPlaying(false);
      }} className={`h-2 rounded-full transition-all ${index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50"}`} aria-label={`Go to slide ${index + 1}`} />)}
      </div>
    </div>;
};
export default HeroSlider;