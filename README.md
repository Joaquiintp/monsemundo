# Monserratenses x el mundo

Sección del sitio web [monserratenses.org.ar](https://monserratenses.org.ar) que showcasea egresados del Colegio Monserrat distribuidos por todo el mundo.

## ✨ Características

- **Introducción institucional elegante**: Tono cálido pero institucional presentando la comunidad global
- **Mapa mundial interactivo**: Visualización de la presencia global de monserratenses (con Google Maps API)
- **Galería de perfiles interactivos**: Cards con fotos que se expanden en modales detallados
- **Tres tipos de contenido**:
  - ✨ **Presentación**: Quién es, dónde está, qué hace
  - 😄 **Anécdotas**: Historias divertidas o significativas del paso por el Monse
  - 💙 **Reflexiones**: Lo que el colegio dejó en sus vidas
- **Contenido multimedia**: Soporte para texto y videos
- **Diseño responsive**: Optimizado para todos los dispositivos
- **Animaciones fluidas**: Transiciones suaves con Framer Motion

## 🛠 Stack Tecnológico

- **Framework**: Next.js 14.2+ con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Mapas**: Google Maps API (opcional)
- **Optimización**: Next.js Image component

## 🚀 Inicio Rápido

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar Google Maps (opcional)**:
```bash
cp .env.example .env.local
# Editar .env.local con tu API key de Google Maps
```

3. **Ejecutar en modo desarrollo**:
```bash
npm run dev
```

4. **Abrir** [http://localhost:3000](http://localhost:3000)

## 📝 Configuración de Google Maps

Para habilitar el mapa interactivo:

1. Obtener una API key en [Google Cloud Console](https://console.cloud.google.com/)
2. Habilitar la JavaScript API de Maps
3. Agregar la key en `.env.local`:
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_api_key_aquí
```

Si no configurás la API key, se mostrará una visualización alternativa igualmente atractiva.

## 🎨 Personalización

### Agregar nuevos egresados

Editar el array `alumniData` en `/src/components/AlumniGallery.tsx`:

```typescript
const alumniData = [
  {
    id: X,
    name: 'Nombre Completo',
    graduationYear: '2020',
    currentLocation: 'Ciudad, País',
    profession: 'Profesión',
    photo: '/path/to/photo.jpg',
    presentation: 'Texto de presentación...',
    anecdote: 'Anécdota del colegio...',
    reflection: 'Reflexión sobre el Monse...',
    contentType: 'text' // o 'video'
  }
];
```

### Modificar ubicaciones del mapa

Editar el array `alumniLocations` en `/src/components/WorldMap.tsx`:

```typescript
const alumniLocations = [
  {
    id: X,
    name: 'Ciudad',
    count: 25,
    country: 'País',
    continent: 'Continente'
  }
];
```

## 📦 Scripts Disponibles

- `npm run dev`: Modo desarrollo
- `npm run build`: Build de producción
- `npm run start`: Servidor de producción
- `npm run lint`: Linter ESLint

## 🎯 Integración con monserratenses.org.ar

Este proyecto está diseñado para integrarse fácilmente al sitio principal:

1. Los componentes son modulares y reutilizables
2. Usa el mismo stack tecnológico (Next.js 14 + Tailwind)
3. Diseño consistente con la identidad del colegio
4. Compatible con Strapi CMS para contenido dinámico

## 📱 Características Responsive

- **Mobile-first**: Diseñado primero para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly**: Botones y áreas de interacción optimizados para touch
- **Performance**: Lazy loading de imágenes y componentes

## 🔄 Roadmap

- [ ] Integración con Strapi CMS
- [ ] Sistema de filtros por ubicación/año
- [ ] Búsqueda por nombre o profesión
- [ ] Formulario de participación
- [ ] Compartir en redes sociales
- [ ] Testimonios en video embebidos
- [ ] Newsletter de historias destacadas

## 📄 Licencia

Este proyecto es parte del sitio web oficial del Colegio Monserrat.
