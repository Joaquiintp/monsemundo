'use client';

import { motion } from 'framer-motion';
import { MapPin, Globe } from 'lucide-react';

// Datos de ejemplo de monserratenses por el mundo
const alumniLocations = [
  { id: 1, name: 'Buenos Aires', count: 156, country: 'Argentina', continent: 'América del Sur' },
  { id: 2, name: 'Madrid', count: 23, country: 'España', continent: 'Europa' },
  { id: 3, name: 'París', count: 18, country: 'Francia', continent: 'Europa' },
  { id: 4, name: 'Nueva York', count: 31, country: 'Estados Unidos', continent: 'América del Norte' },
  { id: 5, name: 'Londres', count: 27, country: 'Reino Unido', continent: 'Europa' },
  { id: 6, name: 'Roma', count: 12, country: 'Italia', continent: 'Europa' },
  { id: 7, name: 'Tokio', count: 8, country: 'Japón', continent: 'Asia' },
  { id: 8, name: 'Sydney', count: 15, country: 'Australia', continent: 'Oceanía' },
  { id: 9, name: 'São Paulo', count: 42, country: 'Brasil', continent: 'América del Sur' },
  { id: 10, name: 'Ciudad de México', count: 19, country: 'México', continent: 'América del Norte' },
  { id: 11, name: 'Barcelona', count: 14, country: 'España', continent: 'Europa' },
  { id: 12, name: 'Miami', count: 25, country: 'Estados Unidos', continent: 'América del Norte' },
];

// Agrupa por continentes
const continentGroups = alumniLocations.reduce((acc, location) => {
  if (!acc[location.continent]) {
    acc[location.continent] = [];
  }
  acc[location.continent].push(location);
  return acc;
}, {} as Record<string, typeof alumniLocations>);

export default function WorldMap() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mapa visual estilizado */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-12 overflow-hidden rounded-lg bg-[#ebe4d3] p-8 shadow-2xl lg:p-12"
        >
          <div className="text-center">
            <Globe className="mx-auto mb-6 h-24 w-24 text-[#5e1415]" />
            <h3 className="mb-4 text-2xl font-bold text-[#625352]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
              {alumniLocations.reduce((sum, location) => sum + location.count, 0)} Monserratenses
            </h3>
            <p className="text-lg text-[#625352]" style={{ fontFamily: 'Times New Roman, Times, serif', lineHeight: '2' }}>
              Distribuidos en {Object.keys(continentGroups).length} continentes y {alumniLocations.length} ciudades principales
            </p>
          </div>

          {/* Nota sobre Google Maps */}
          <div className="mt-8 rounded-lg bg-white/60 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-[#5e1415]" />
              <p className="text-sm text-[#625352]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                El mapa interactivo de Google Maps se activará cuando configures tu API key en NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
