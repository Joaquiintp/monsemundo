'use client';

import { motion } from 'framer-motion';
import { Globe2, Heart, Users } from 'lucide-react';

export default function ParticipationCards() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4 mb-10"
          >
            <p className="text-lg leading-loose text-[#625352] sm:text-xl" style={{ fontFamily: 'Times New Roman, Times, serif', lineHeight: '2' }}>
              Somos egresados del <strong>Colegio Nacional de Monserrat</strong> que nos hemos desparramado 
              por todo el mundo, pero sin perder la esencia que nos respalda.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid gap-6 sm:grid-cols-3"
          >
            <div className="group rounded-lg bg-[#ebe4d3] p-6 transition-all hover:bg-[#625352]">
              <Users className="mx-auto mb-3 h-7 w-7 text-[#625352] group-hover:text-[#ebe4d3]" />
              <h3 className="mb-2 text-base font-semibold uppercase text-[#625352] group-hover:text-[#ebe4d3]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '2px' }}>Presentándote</h3>
              <p className="text-xs text-[#625352] group-hover:text-[#ebe4d3]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                Contanos quién sos, dónde estás, qué hacés
              </p>
            </div>
            
            <div className="group rounded-lg bg-[#ebe4d3] p-6 transition-all hover:bg-[#625352]">
              <Heart className="mx-auto mb-3 h-7 w-7 text-[#625352] group-hover:text-[#ebe4d3]" />
              <h3 className="mb-2 text-base font-semibold uppercase text-[#625352] group-hover:text-[#ebe4d3]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '2px' }}>Compartiendo</h3>
              <p className="text-xs text-[#625352] group-hover:text-[#ebe4d3]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                Una anécdota divertida o significativa del Monse
              </p>
            </div>
            
            <div className="group rounded-lg bg-[#ebe4d3] p-6 transition-all hover:bg-[#625352]">
              <Globe2 className="mx-auto mb-3 h-7 w-7 text-[#625352] group-hover:text-[#ebe4d3]" />
              <h3 className="mb-2 text-base font-semibold uppercase text-[#625352] group-hover:text-[#ebe4d3]" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '2px' }}>Reflexionando</h3>
              <p className="text-xs text-[#625352] group-hover:text-[#ebe4d3]" style={{ fontFamily: 'Lora, Georgia, serif' }}>
                Sobre lo que el colegio dejó en vos o significó en tu vida
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
