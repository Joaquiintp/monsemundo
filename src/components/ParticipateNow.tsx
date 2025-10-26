'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ParticipateNow() {
  return (
    <section className="relative bg-white py-16 lg:py-20">
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Cápsula CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#5e1415] to-[#7a1a1c] p-8 sm:p-12 text-center shadow-xl transition-all hover:shadow-2xl">
              {/* Decorative background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '40px 40px'
                }}></div>
              </div>

              <div className="relative z-10">
                <h2 
                  className="mb-8 text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-relaxed"
                  style={{ fontFamily: 'Lora, Georgia, serif' }}
                >
                  Compartí tu historia y conectate con monserratenses de todo el mundo
                </h2>

                <button className="group/btn inline-flex items-center gap-3 rounded-full bg-[#ebe4d3] px-8 py-4 text-lg font-semibold text-[#5e1415] transition-all hover:bg-white hover:scale-105 hover:shadow-lg"
                  style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '1px' }}
                >
                  ENVIAR MI HISTORIA
                  <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                </button>

                <div className="mt-8 space-y-2">
                  <p 
                    className="text-base text-white"
                    style={{ fontFamily: 'Lora, Georgia, serif' }}
                  >
                    🎥 <strong>Podés hacerlo por escrito o en un video corto</strong>
                  </p>
                  <p 
                    className="text-sm text-[#ebe4d3] opacity-90 leading-relaxed"
                    style={{ fontFamily: 'Lora, Georgia, serif' }}
                  >
                    Queremos visibilizar qué estamos haciendo hoy, dónde estamos y qué significó el Monse en nuestras vidas.
                  </p>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
