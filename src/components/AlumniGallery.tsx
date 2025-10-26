'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, MapPin, Calendar, Heart, MessageCircle, Video, Pen } from 'lucide-react';

// Datos de ejemplo de egresados
const alumniData = [
  {
    id: 1,
    name: 'Dr. François Peinado',
    graduationYear: '2010',
    currentLocation: 'Madrid, España',
    profession: 'Médico Cardiólogo',
    photo: '/images/Dr_Francois_Peinado.jpg',
    presentation: 'Soy François Peinado, egresado del Monse en 2010. Actualmente trabajo como médico cardiólogo en Madrid. El Monse me enseñó a pensar de forma crítica y a nunca rendirme ante los desafíos.',
    anecdote: 'Recuerdo las tardes en el laboratorio de química con el profesor López, donde aprendimos que los errores también enseñan. Esa mentalidad me ayudó mucho en mi carrera médica.',
    reflection: 'El Monserrat me dio las herramientas para adaptarme a cualquier situación. Los valores de esfuerzo, solidaridad y excelencia académica me acompañan cada día en mi trabajo y vida personal.',
    contentType: 'text'
  },
  {
    id: 2,
    name: 'Adrián Guillermo Rodríguez',
    graduationYear: '2008',
    currentLocation: 'Nueva York, Estados Unidos',
    profession: 'Ingeniero de Software',
    photo: '/images/adrian-guillermo-rodriguez.jpg',
    presentation: 'Adrián Rodríguez, promoción 2008. Soy ingeniero de software en una startup tecnológica de Nueva York. Mi paso por el Monse marcó el rumbo de mi vocación por la tecnología.',
    anecdote: 'Durante las competencias de matemáticas representando al colegio, descubrí mi pasión por resolver problemas complejos. Esos desafíos fueron el inicio de mi carrera en tecnología.',
    reflection: 'El Monserrat no solo me preparó académicamente, sino que formó mi carácter. La disciplina y el pensamiento lógico que aprendí allí guían mi trabajo diario.',
    contentType: 'video'
  },
  {
    id: 3,
    name: 'Carlos Ferrero',
    graduationYear: '2012',
    currentLocation: 'São Paulo, Brasil',
    profession: 'Arquitecto Sustentable',
    photo: '/images/carlos-ferrero.jpg',
    presentation: 'Soy Carlos Ferrero, arquitecto especializado en construcción sustentable. Vivo en São Paulo desde 2018, trabajando en proyectos de vivienda social ecológica.',
    anecdote: '¡Las clases de arte con la seño Martínez despertaron mi amor por el diseño! Pasábamos horas dibujando los patios del colegio y soñando con crear espacios hermosos.',
    reflection: 'El Monse me enseñó que la educación va más allá del aula. Los proyectos comunitarios que hicimos me mostraron la importancia de poner el conocimiento al servicio de los demás.',
    contentType: 'text'
  },
  {
    id: 4,
    name: 'Cristian Centurión',
    graduationYear: '2015',
    currentLocation: 'Londres, Reino Unido',
    profession: 'Economista',
    photo: '/images/cristian-centurion.jpg',
    presentation: 'Cristian Centurión, economista trabajando en políticas públicas en Londres. El Monserrat me dio las bases para entender que la economía debe estar al servicio de las personas.',
    anecdote: 'En quinto año, organizamos una mini empresa de dulces caseros. Fue mi primera experiencia emprendedora y me enseñó sobre trabajo en equipo, liderazgo y responsabilidad.',
    reflection: 'Los debates en las clases de filosofía me enseñaron a cuestionar, a escuchar diferentes perspectivas y a formar mis propios criterios. Esas habilidades son esenciales en mi trabajo actual.',
    contentType: 'text'
  },
  {
    id: 5,
    name: 'Danilo Zuttion',
    graduationYear: '2009',
    currentLocation: 'Tokio, Japón',
    profession: 'Profesor de Español',
    photo: '/images/danilo-zuttion.jpg',
    presentation: 'Soy Danilo Zuttion, profesor de español en una universidad de Tokio. Llevo 8 años en Japón enseñando no solo el idioma, sino también la cultura latinoamericana.',
    anecdote: 'Las obras de teatro del colegio me dieron confianza para hablar en público. Esa seguridad me ayudó enormemente cuando llegué a Japón y tuve que adaptarme a una cultura tan diferente.',
    reflection: 'El Monse me enseñó a valorar mis raíces mientras me abría al mundo. Esa identidad sólida me permite compartir lo mejor de nuestra cultura con mis estudiantes japoneses.',
    contentType: 'video'
  },
  {
    id: 6,
    name: 'Diego Castro',
    graduationYear: '2011',
    currentLocation: 'Sydney, Australia',
    profession: 'Chef Ejecutivo',
    photo: '/images/diego-castro.jpg',
    presentation: 'Diego Castro, chef ejecutivo en uno de los restaurantes más reconocidos de Sydney. Mi pasión por la cocina nació en las clases de química del Monse.',
    anecdote: 'En el laboratorio aprendí que cocinar es como hacer química: cada ingrediente tiene su función y el timing es crucial. El profesor siempre decía "la precisión es clave".',
    reflection: 'El Monserrat me enseñó que la excelencia se logra con dedicación diaria. Ese mismo rigor que aplicaba en los estudios lo aplico ahora en cada plato que preparo.',
    contentType: 'text'
  }
];

interface AlumniModalProps {
  alumni: typeof alumniData[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

function AlumniModal({ alumni, isOpen, onClose }: AlumniModalProps) {
  if (!alumni) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-2xl"
          >
            <div className="relative">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 rounded-full bg-[#ebe4d3] p-2 shadow-lg transition-colors hover:bg-[#625352]"
              >
                <X className="h-5 w-5 text-[#625352] hover:text-[#ebe4d3]" />
              </button>

              <div className="grid lg:grid-cols-2">
                {/* Foto */}
                <div className="relative h-96 lg:h-full">
                  <Image
                    src={alumni.photo}
                    alt={alumni.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Contenido */}
                <div className="p-8 bg-[#ebe4d3]">
                  <div className="mb-6">
                    <h2 className="mb-2 text-3xl font-bold text-[#5e1415]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                      {alumni.name}
                    </h2>
                    <p className="text-lg font-medium text-[#625352]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}>
                      {alumni.profession}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-sm text-[#625352]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Promoción {alumni.graduationYear}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{alumni.currentLocation}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Presentación */}
                    <div className="rounded-lg bg-white p-4">
                      <div className="mb-3 flex items-center gap-2">
                        {alumni.contentType === 'video' ? (
                          <Video className="h-5 w-5 text-[#5e1415]" />
                        ) : (
                          <Pen className="h-5 w-5 text-[#5e1415]" />
                        )}
                        <h3 className="text-lg font-semibold uppercase text-[#625352]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}>
                          ✨ Presentación
                        </h3>
                      </div>
                      <p className="leading-loose text-[#625352]" style={{ fontFamily: 'Times New Roman, Times, serif', lineHeight: '2' }}>
                        {alumni.presentation}
                      </p>
                    </div>

                    {/* Anécdota */}
                    <div className="rounded-lg bg-white p-4">
                      <div className="mb-3 flex items-center gap-2">
                        <MessageCircle className="h-5 w-5 text-[#5e1415]" />
                        <h3 className="text-lg font-semibold uppercase text-[#625352]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}>
                          😄 Anécdota
                        </h3>
                      </div>
                      <p className="leading-loose text-[#625352]" style={{ fontFamily: 'Times New Roman, Times, serif', lineHeight: '2' }}>
                        {alumni.anecdote}
                      </p>
                    </div>

                    {/* Reflexión */}
                    <div className="rounded-lg bg-white p-4">
                      <div className="mb-3 flex items-center gap-2">
                        <Heart className="h-5 w-5 text-[#5e1415]" />
                        <h3 className="text-lg font-semibold uppercase text-[#625352]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}>
                          💙 Reflexión
                        </h3>
                      </div>
                      <p className="leading-loose text-[#625352]" style={{ fontFamily: 'Times New Roman, Times, serif', lineHeight: '2' }}>
                        {alumni.reflection}
                      </p>
                    </div>
                  </div>

                  {alumni.contentType === 'video' && (
                    <div className="mt-6 rounded-lg bg-[#5e1415] p-4">
                      <div className="flex items-center gap-2 text-[#ebe4d3]">
                        <Video className="h-5 w-5" />
                        <span className="text-sm font-medium" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                          Contenido disponible en video
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function AlumniGallery() {
  const [selectedAlumni, setSelectedAlumni] = useState<typeof alumniData[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (alumni: typeof alumniData[0]) => {
    setSelectedAlumni(alumni);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedAlumni(null), 300);
  };

  return (
    <section className="py-16 lg:py-24" style={{ backgroundImage: 'linear-gradient(180deg, #5e1415 19%, #ffffff 19%)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl" style={{ fontFamily: 'Lora, Georgia, serif' }}>
            Nuestras Historias
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white" style={{ fontFamily: 'Lora, Georgia, serif', lineHeight: '2' }}>
            Conocé las experiencias, anécdotas y reflexiones de monserratenses alrededor del mundo
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {alumniData.map((alumni, index) => (
            <motion.div
              key={alumni.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => openModal(alumni)}
              className="group relative cursor-pointer overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="relative h-80">
                <Image
                  src={alumni.photo}
                  alt={alumni.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5e1415]/90 via-[#5e1415]/30 to-transparent" />
                
                {alumni.contentType === 'video' && (
                  <div className="absolute right-3 top-3">
                    <div className="rounded-full bg-[#ebe4d3] p-2">
                      <Video className="h-4 w-4 text-[#5e1415]" />
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="mb-1 text-xl font-bold" style={{ fontFamily: 'Lora, Georgia, serif' }}>{alumni.name}</h3>
                  <p className="mb-2 text-sm font-medium opacity-90" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}>
                    {alumni.profession}
                  </p>
                  <div className="flex items-center gap-4 text-xs opacity-75" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>Promoción {alumni.graduationYear}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{alumni.currentLocation}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#ebe4d3]">
                <p className="line-clamp-3 text-sm text-[#625352]" style={{ fontFamily: 'Lora, Georgia, serif', lineHeight: '1.8' }}>
                  {alumni.presentation}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-1">
                    <span className="text-xs">✨</span>
                    <span className="text-xs">😄</span>
                    <span className="text-xs">💙</span>
                  </div>
                  <span className="text-xs font-medium uppercase text-[#5e1415]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}>
                    Ver historia completa →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AlumniModal
        alumni={selectedAlumni}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
}
