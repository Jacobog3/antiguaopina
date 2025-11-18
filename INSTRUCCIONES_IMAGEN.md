# 📸 Cómo Conseguir Imagen de Antigua Guatemala

## ⚠️ Problema Actual
La imagen del hero NO es de Antigua Guatemala. Es temporal.

## ✅ Solución - 3 Opciones:

### Opción 1: Buscar en Unsplash (GRATIS y LEGAL)

1. Ve a: https://unsplash.com
2. Busca: **"Antigua Guatemala"** o **"Guatemala colonial"**
3. Encuentra una foto del **Arco de Santa Catalina** o **Plaza Central**
4. Click derecho → **Copiar dirección de imagen**
5. Pega la URL en `app/page.tsx` línea 18

**Ejemplo de búsquedas:**
- https://unsplash.com/s/photos/antigua-guatemala
- https://unsplash.com/s/photos/guatemala-colonial
- https://unsplash.com/s/photos/central-america-colonial

### Opción 2: Usar Tu Propia Foto (MEJOR)

1. Toma una foto del Arco de Santa Catalina con tu celular
2. Comprímela en: https://tinypng.com
3. Guárdala como: `/public/images/hero.jpg`
4. Cambia en `app/page.tsx` línea 18:

```typescript
<img 
  src="/images/hero.jpg"
  alt="Antigua Guatemala"
  className="w-full h-full object-cover"
/>
```

### Opción 3: Pedir a un Fotógrafo Local

Si conoces a alguien que tome fotos en Antigua, pídele una foto:
- Arco de Santa Catalina (icónico)
- Plaza Central
- Volcán de Agua de fondo
- Calles empedradas

---

## 🎨 Características de la Foto Ideal:

✅ **Resolución:** Mínimo 2000px de ancho
✅ **Orientación:** Horizontal (landscape)
✅ **Iluminación:** Natural, día soleado
✅ **Elementos:** Arco, volcán, o plaza
✅ **Sin personas** o con pocas personas (para privacidad)

---

## ⚡ Después de Conseguir la Imagen:

1. **Comprime** la imagen (TinyPNG.com)
2. **Reemplaza** en `app/page.tsx` línea 18
3. **Prueba** que se vea bien en móvil y desktop
4. **Listo!** 🎉

