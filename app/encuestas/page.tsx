import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock } from "lucide-react";

// Aquí agregarás tus encuestas reales cuando las crees en Tally.so
// Por ahora están 3 ejemplos para visualizar el diseño (reemplaza las URLs cuando tengas las reales)
const encuestas = [
  {
    id: 1,
    titulo: "Prioridades del Centro Histórico",
    descripcion: "Ayúdanos a identificar las principales necesidades de infraestructura y servicios en el centro de Antigua Guatemala.",
    tallyUrl: "https://tally.so/r/XXXXX", // Reemplaza con tu URL de Tally
    activa: true,
    duracion: "10 min"
  },
  {
    id: 2,
    titulo: "Seguridad y Alumbrado Público",
    descripcion: "Queremos conocer tu percepción sobre la seguridad en diferentes zonas de la ciudad y las necesidades de mejora en el alumbrado.",
    tallyUrl: "https://tally.so/r/XXXXX", // Reemplaza con tu URL de Tally
    activa: true,
    duracion: "5 min"
  },
  {
    id: 3,
    titulo: "Transporte y Movilidad",
    descripcion: "Comparte tu experiencia sobre el transporte público, tráfico y movilidad en Antigua Guatemala.",
    tallyUrl: "https://tally.so/r/XXXXX", // Reemplaza con tu URL de Tally
    activa: true,
    duracion: "8 min"
  },
];

export default function EncuestasPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
        <div className="relative py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Encuestas Activas
              </h1>
              <p className="text-xl text-gray-700">
                Participa en las encuestas disponibles y ayúdanos a entender mejor las necesidades de Antigua Guatemala.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Encuestas Grid */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {encuestas.map((encuesta) => (
              <Card key={encuesta.id} className="flex flex-col border-2 hover:border-primary transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{encuesta.titulo}</CardTitle>
                    {encuesta.activa && (
                      <Badge className="bg-orange-500 hover:bg-orange-600 text-white">Activa</Badge>
                    )}
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {encuesta.descripcion}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex items-center gap-4 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{encuesta.duracion}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full group-hover:shadow-lg transition-shadow" size="lg">
                    <a href={encuesta.tallyUrl} target="_blank" rel="noopener noreferrer">
                      Participar Ahora
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {encuestas.length === 0 && (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="h-24 w-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="h-12 w-12 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Próximamente
                </h3>
                <p className="text-lg text-gray-600">
                  Estamos preparando las primeras encuestas para conocer tu opinión sobre Antigua Guatemala.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Tu Participación es Anónima y Segura
            </h2>
            <p className="text-lg text-gray-700">
              Todas las encuestas son completamente anónimas. Tu información nunca será compartida 
              y solo será utilizada para entender mejor las necesidades de nuestra comunidad.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}


