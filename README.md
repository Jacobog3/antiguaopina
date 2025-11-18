# Antigua Opina

Plataforma ciudadana para compartir las necesidades y opiniones de Antigua Guatemala.

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js 18 o superior
- npm o yarn

### Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Ejecutar el servidor de desarrollo:**
```bash
npm run dev
```

3. **Abrir en el navegador:**
Visita [http://localhost:3000](http://localhost:3000)

## 📝 Cómo Agregar Encuestas

### Paso 1: Crear Encuestas en Tally.so

1. Ve a [https://tally.so](https://tally.so)
2. Regístrate/Inicia sesión
3. Crea una nueva encuesta
4. Personaliza con tus colores (naranja #f97316 recomendado)
5. Copia la URL de tu encuesta

### Paso 2: Agregar al Sitio

Edita el archivo `app/encuestas/page.tsx`:

```typescript
const encuestas = [
  {
    id: 1,
    titulo: "Tu título aquí",
    descripcion: "Tu descripción aquí",
    tallyUrl: "TU_URL_DE_TALLY_AQUÍ", // ⬅️ Pega tu URL aquí
    activa: true,
    participantes: 0,
    duracion: "10 min"
  },
  // Agrega más encuestas aquí...
];
```

## 🖼️ Cómo Cambiar las Imágenes

### Imagen Hero (Página Principal)

Edita `app/page.tsx` línea 15:

```typescript
<img 
  src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?q=80&w=2400" 
  alt="Ciudad colonial"
  className="w-full h-full object-cover"
/>
```

**Recomendaciones:**
- Usa una foto de Antigua Guatemala (Arco de Santa Catalina, Plaza Central, Volcán de Agua)
- Resolución mínima: 2000px de ancho
- Optimiza la imagen antes de subirla (comprime con [TinyPNG](https://tinypng.com))
- Sube a `/public/images/hero.jpg` y usa `/images/hero.jpg` como src

**Dónde conseguir imágenes gratis:**
- [Unsplash](https://unsplash.com) - Fotos de alta calidad (libre de copyright)
- [Pexels](https://pexels.com) - Miles de fotos gratis
- Tus propias fotos de Antigua Guatemala

## 🎨 Personalización

### Colores
Los colores principales están en `app/globals.css`:
- Primary: Naranja (#f97316)
- Puedes cambiarlos según tus necesidades

### Contenido
- **Homepage**: `app/page.tsx`
- **Encuestas**: `app/encuestas/page.tsx`
- **Acerca de**: `app/acerca-de/page.tsx`

## 🚢 Despliegue en Vercel

1. **Sube tu código a GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin TU_REPO_URL
git push -u origin main
```

2. **Conecta con Vercel:**
- Ve a [https://vercel.com](https://vercel.com)
- Importa tu repositorio de GitHub
- Vercel detectará Next.js automáticamente
- Click en "Deploy"

3. **¡Listo!**
Tu sitio estará disponible en: `tu-proyecto.vercel.app`

## 📦 Estructura del Proyecto

```
antiguaopinea/
├── app/
│   ├── page.tsx              # Homepage
│   ├── encuestas/
│   │   └── page.tsx          # Página de encuestas
│   ├── acerca-de/
│   │   └── page.tsx          # Página acerca de
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Estilos globales
├── components/
│   ├── navbar.tsx            # Barra de navegación
│   ├── footer.tsx            # Footer
│   └── ui/                   # Componentes de shadcn/ui
├── lib/
│   └── utils.ts              # Utilidades
└── public/                   # Archivos estáticos
```

## 🛠️ Tecnologías

- **Next.js 15** - Framework de React con Turbo Mode
- **React 18** - Librería de UI
- **TypeScript 5.6** - Tipado estático
- **Tailwind CSS 3.4** - Estilos
- **shadcn/ui** - Componentes UI basados en Radix UI
- **Lucide React** - Iconos modernos
- **Tally.so** - Plataforma de encuestas

## 📄 Licencia

Este proyecto es para uso de la comunidad de Antigua Guatemala.


