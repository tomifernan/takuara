import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Location() {
  return (
    <section id="ubicacion" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            Nuestra Ubicación
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Encuéntranos fácilmente y visita nuestra tienda física
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <MapPin className="h-6 w-6 text-primary" />
                Dirección
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-lg font-semibold mb-2">Takuara</p>
                <p className="text-muted-foreground leading-relaxed">
                  Belgrano 283
                  <br />
                  San Nicolás de los Arroyos
                  <br />
                  Buenos Aires, Argentina
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <span className="font-semibold">3364528395</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="rounded-lg overflow-hidden border h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.7!2d-60.2277!3d-33.3333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b76c0000000000%3A0x0!2sBelgrano%20283%2C%20San%20Nicol%C3%A1s%20de%20los%20Arroyos%2C%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de SportWear Pro"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
