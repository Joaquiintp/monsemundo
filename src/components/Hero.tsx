'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Banner Principal con Logo e Imagen */}
      <div className="relative bg-[#ebe4d3] py-4 lg:py-6">
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            {/* Logo a la izquierda */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative h-80 w-60 sm:h-96 sm:w-72 lg:h-[28rem] lg:w-84">
                <Image
                  src="/images/torre .png"
                  alt="Torre del Colegio Nacional de Monserrat"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>

            {/* Título a la derecha */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <h1 
                className="mb-6 text-4xl font-bold tracking-tight text-[#5e1415] sm:text-5xl lg:text-6xl xl:text-7xl" 
                style={{ fontFamily: 'Lora, Georgia, serif' }}
              >
                Monserratenses
                <br />
                <span className="text-[#625352]">por el mundo</span>
              </h1>
              
              <h2 
                className="mb-4 text-xl sm:text-2xl lg:text-3xl font-semibold text-[#625352] italic"
                style={{ fontFamily: 'Lora, Georgia, serif' }}
              >
                Con la luz del Monserrat
              </h2>
              
              <p 
                className="text-base sm:text-lg text-[#625352] leading-relaxed"
                style={{ fontFamily: 'Times New Roman, Times, serif', lineHeight: '1.8' }}
              >
                Aquella luz que nos acompaño y guió lejos de casa. Por eso, cada rincón del planeta guarda historias de monserratenses que llevan consigo los valores, la formación y los recuerdos que nos unen más allá de las distancias.
              </p>
              
              <div className="mt-6 h-1 w-20 bg-[#5e1415] mx-auto lg:mx-0"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
