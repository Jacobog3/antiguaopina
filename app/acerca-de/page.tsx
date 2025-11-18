import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Shield, Heart } from "lucide-react";

export default function AcercaDePage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Acerca de Antigua Opina
            </h1>
            <p className="text-xl text-gray-700">
              Una iniciativa ciudadana para escuchar y entender las verdaderas necesidades de Antigua Guatemala
            </p>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="h-10 w-10 text-primary" />
                  <h2 className="text-2xl font-bold">Nuestra Misión</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Crear un espacio donde todos los antigüeños puedan expresar sus opiniones, 
                  necesidades y visiones para nuestra ciudad de manera libre, anónima y segura.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="h-10 w-10 text-primary" />
                  <h2 className="text-2xl font-bold">Nuestra Visión</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Una Antigua Guatemala donde las decisiones se tomen basadas en las verdaderas 
                  necesidades de sus habitantes, construyendo un futuro juntos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ¿Qué hacemos? */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              ¿Qué Hacemos?
            </h2>
            <div className="space-y-6 text-lg text-gray-700">
              <p className="leading-relaxed">
                <strong className="text-gray-900">Antigua Opina</strong> es una plataforma ciudadana independiente 
                que busca recopilar las opiniones, necesidades y propuestas de los habitantes de Antigua Guatemala 
                a través de encuestas y espacios de participación.
              </p>
              <p className="leading-relaxed">
                Creemos que para construir una mejor ciudad, primero debemos escuchar. Por eso, 
                facilitamos encuestas sobre temas relevantes para nuestra comunidad: infraestructura, 
                seguridad, servicios públicos, cultura, medio ambiente y más.
              </p>
              <p className="leading-relaxed">
                Los resultados de estas encuestas son un reflejo de lo que los antigüeños realmente 
                necesitan y desean para su ciudad. Esta información puede servir para orientar acciones 
                y decisiones que beneficien a todos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Nuestros Valores
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <Shield className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Transparencia</h3>
                  <p className="text-gray-700">
                    Los resultados de las encuestas son compartidos de manera clara y honesta con la comunidad.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Shield className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Privacidad</h3>
                  <p className="text-gray-700">
                    Tu participación es completamente anónima. No recopilamos información personal identificable.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Heart className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Inclusión</h3>
                  <p className="text-gray-700">
                    Todas las voces son importantes. Queremos escuchar a todos los antigüeños sin distinción.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Target className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Acción</h3>
                  <p className="text-gray-700">
                    No solo escuchamos, buscamos que los resultados se traduzcan en mejoras reales para Antigua.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-orange-500 to-amber-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              ¿Preguntas o Sugerencias?
            </h2>
            <p className="text-xl opacity-90">
              Estamos aquí para escucharte. Si tienes alguna pregunta, sugerencia o tema que 
              te gustaría que abordemos en una encuesta, contáctanos.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}


