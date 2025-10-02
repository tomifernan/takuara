import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

export function Hours() {
  const schedule = [
    { day: "Lunes - Sabado", hours: "9:00 AM - 13:00 PM" },
    { day: "Lunes - Sabado", hours: "17:00 PM - 20:00 PM" },
  ];

  return (
    <section id="horarios" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            Horarios de Atención
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Visítanos en nuestra tienda física durante nuestro horario de
            atención
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Clock className="h-6 w-6 text-primary" />
                Horario de la Tienda
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schedule.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 border-b last:border-b-0"
                  >
                    <span className="font-semibold text-lg">{item.day}</span>
                    <span className="text-accent font-semibold text-lg">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-card rounded-lg border">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Nota:</strong> Los
                  horarios pueden variar durante días festivos. Te recomendamos
                  llamar antes de visitarnos en fechas especiales.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
