import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <MessageCircle className="h-6 w-6 text-primary" />
              <span className="text-gray-900">Antigua Opina</span>
            </Link>
            <p className="text-gray-600 max-w-md">
              Una plataforma ciudadana para escuchar y entender las necesidades de Antigua Guatemala.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-primary transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/encuestas" className="text-gray-600 hover:text-primary transition-colors">
                  Encuestas
                </Link>
              </li>
              <li>
                <Link href="/acerca-de" className="text-gray-600 hover:text-primary transition-colors">
                  Acerca De
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contacto</h3>
            <p className="text-gray-600">
              Para preguntas o sugerencias, escríbenos a:{" "}
              <a href="mailto:contacto@antiguaopina.com" className="text-primary hover:underline">
                contacto@antiguaopina.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Antigua Opina. Todos los derechos reservados.</p>
          <p className="mt-2 text-sm">Hecho con ❤️ para Antigua Guatemala</p>
        </div>
      </div>
    </footer>
  );
}


