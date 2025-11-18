import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";
import { NavLink } from "./NavLink";
import logo from "@/assets/logo-apdc.jpg";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="APDC Logo" className="h-12 w-12 object-contain" />
              <div>
                <div className="font-bold text-lg text-white">APDC</div>
                <div className="text-xs text-slate-400">Actions pour la Paix</div>
              </div>
            </div>
            <p className="text-sm text-slate-300">
              Organisation non gouvernementale œuvrant pour la paix et le développement communautaire dans l'est de la RDC.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-sm text-slate-300 hover:text-primary transition-colors">
                  Accueil
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-sm text-slate-300 hover:text-primary transition-colors">
                  À Propos
                </NavLink>
              </li>
              <li>
                <NavLink to="/programs" className="text-sm text-slate-300 hover:text-primary transition-colors">
                  Nos Programmes
                </NavLink>
              </li>
              <li>
                <NavLink to="/blog" className="text-sm text-slate-300 hover:text-primary transition-colors">
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-sm text-slate-300 hover:text-primary transition-colors">
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/donate" className="text-sm text-slate-300 hover:text-primary transition-colors">
                  Faire un Don
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-slate-300">
                  Fizi Centre, Sud-Kivu, RD Congo
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-primary mt-1 flex-shrink-0" />
                <div className="text-sm text-slate-300">
                  <div>+243 975 365 912</div>
                  <div>+243 823 874 963</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href="mailto:apdcrdcongo@gmail.com"
                  className="text-sm text-slate-300 hover:text-primary transition-colors"
                >
                  apdcrdcongo@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-white mb-4">Suivez-Nous</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors text-slate-300"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors text-slate-300"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors text-slate-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400 text-center md:text-left">
              © {new Date().getFullYear()} APDC. Tous droits réservés.
            </p>
            <p className="text-sm text-slate-400 text-center">
              Certificat n° JUST.112/DP/SKV/CA/8060/2024
            </p>
            <p className="text-sm text-slate-400 text-center md:text-right">
              Fièrement conçu par{" "}
              <a 
                href="https://oredytech.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors font-medium"
              >
                Oredy TECHNOLOGIES
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
