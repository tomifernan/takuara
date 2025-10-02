import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-primary" />
              <span className="font-playfair text-xl font-bold text-primary">
                Takuara
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Tu tienda de confianza para ropa deportiva de calidad. Equipando
              atletas desde 2015.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/p/Takuara-ropa-deportiva-100063661506183/?locale=es_LA"
                className="p-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-primary" />
              </a>
              <a
                href="https://www.instagram.com/takuara_ropadeportiva/?hl=es"
                className="p-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#productos"
                  className="hover:text-primary transition-colors"
                >
                  Productos
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  className="hover:text-primary transition-colors"
                >
                  Quiénes Somos
                </a>
              </li>
              <li>
                <a
                  href="#horarios"
                  className="hover:text-primary transition-colors"
                >
                  Horarios
                </a>
              </li>
              <li>
                <a
                  href="#ubicacion"
                  className="hover:text-primary transition-colors"
                >
                  Ubicación
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:text-primary transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Categorías</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Camisetas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Pantalones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Chaquetas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Shorts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Accesorios
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Belgrano 238</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <span>3364528395</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <span>info@sportwearpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} SportWear Pro. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
