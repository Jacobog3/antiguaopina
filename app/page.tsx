import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Users, TrendingUp, Heart } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/85 via-amber-500/80 to-orange-600/85 z-10" />
          {/* Imagen del Arco de Santa Catalina, Antigua Guatemala
              Fuente: Unsplash - https://unsplash.com/photos/2Ix8tW05j0I
              Fotógrafo: Alexander Schimmeck - Licencia: Libre de uso */}
          <img 
            src="/images/alexander-schimmeck-2Ix8tW05j0I-unsplash.jpg"
            alt="Arco de Santa Catalina, Antigua Guatemala"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 py-24 md:py-40">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
                Tu Voz Construye el Futuro de Antigua
              </h1>
              <p className="text-xl md:text-2xl text-white/95 drop-shadow-md">
                Una plataforma donde los antigüeños podemos compartir nuestras necesidades, 
                ideas y visión para nuestra ciudad.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" className="text-lg bg-white text-orange-600 hover:bg-white/90 shadow-xl">
                  <Link href="/encuestas">
                    Participar en Encuestas
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg border-2 border-white bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm">
                  <Link href="/acerca-de">
                    Conocer Más
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por Qué Antigua Opina?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Porque cada voz cuenta en la construcción de una mejor ciudad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                  <MessageSquare className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Tu Opinión Importa</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Comparte tus ideas y necesidades de manera directa y anónima.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Voz Colectiva</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Unidos identificamos las prioridades reales de nuestra comunidad.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Datos Transparentes</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Resultados claros que reflejan las necesidades de Antigua.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">Para Antigua</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Una iniciativa ciudadana enfocada en el bienestar de nuestra ciudad.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-orange-500 to-amber-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">
              Hagamos que Nuestra Voz se Escuche
            </h2>
            <p className="text-xl md:text-2xl opacity-90">
              Cada opinión nos ayuda a construir una Antigua más cercana a lo que todos soñamos.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg mt-4">
              <Link href="/encuestas">
                Ver Encuestas Activas
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}


