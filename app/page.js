'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Calendar, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [hearts, setHearts] = useState([]);
  
  useEffect(() => {
    // Generar corazones flotantes
    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      size: 20 + Math.random() * 30
    }));
    setHearts(newHearts);
  }, []);

  const photos = [
    { id: 1, src: "/images/foto1.jpeg", caption: "Cuando por fin nos conocimos un poquito más y más cómodo no se podía estar contigo parecíamos novios sin serlo y eso ya dijo mucho..." },
    { id: 2, src: "/images/foto2.jpeg", caption: "Cuando te fuiste de viaje que no te podías ir sin mi camiseta que apestaba a kilómetros con erba pura (le eché medio bote) pero valió la pena. Y ahí me di cuenta de que siempre me estabas hablando y mandándome videos y fotos y eso lo valoré mucho." },
    { id: 3, src: "/images/foto3.jpeg", caption: "Simplemente la gitana más guapa que he visto en mi vida, ¡Te como esa cara dios mío!" },
    { id: 4, src: "/images/foto4.jpeg", caption: "Nuestros paseos por el centro que como no tenía que echarte una foto porque estabas preciosa." },
    { id: 5, src: "/images/foto5.jpeg", caption: "Nuestro match de outfit siempre operativo y vaya parejaza, cada vez me gustaba más salir contigo a cualquier plan." },
    { id: 6, src: "/images/foto6.jpeg", caption: "Mítico día de intento de foto de Quevedo y como no, me lo pasé SUPERRR Biennn" },
    { id: 7, src: "/images/foto7.jpeg", caption: "Esta foto la miro mucho cuando estoy solo y estás dormida la veo porque sales estupendamente guapa y me encanta simplemente." },
    { id: 8, src: "/images/foto8.jpeg", caption: "Aunque la foto se hizo más por el paisaje de fondo para mí eres mucho más guapa que ese fondo y solo me sale mirarte a ti en esa foto" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 overflow-hidden relative">
      {/* Corazones flotantes de fondo */}
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute text-pink-300 opacity-20 animate-float"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            top: '100%'
          }}
          fill="currentColor"
        />
      ))}

      {/* Header romántico */}
      <header className="relative pt-20 pb-16 text-center px-4">
        <div className="animate-fade-in">
          <div className="inline-block mb-6">
            <Heart className="w-16 h-16 text-red-500 mx-auto animate-pulse-slow" fill="currentColor" />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-red-500 to-rose-600 animate-slide-up" 
              style={{ fontFamily: "'Playfair Display', serif" }}>
            Dani & Carmen
          </h1>
          <p className="text-2xl text-rose-600 animate-slide-up" style={{ animationDelay: '0.2s', fontFamily: "'Dancing Script', cursive" }}>
            Nuestra Historia de Amor
          </p>
        </div>
      </header>

      {/* Nuestra Historia */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 md:p-16 border-4 border-pink-200 relative animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="bg-red-500 rounded-full p-4 shadow-lg">
              <Calendar className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-red-600" style={{ fontFamily: "'Playfair Display', serif" }}>
            Cómo nos conocimos
          </h2>
          
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>
            <div className="flex items-start gap-4">
              <Sparkles className="w-6 h-6 text-pink-500 flex-shrink-0 mt-1" />
              <p>
                <span className="text-2xl font-bold text-red-500">Verano de 2023</span>, 
                en la hermosa <span className="font-semibold text-rose-600">playa de Chiclana</span>, 
                nuestros caminos se cruzaron de la manera más inesperada.
              </p>
            </div>
            
            <p className="pl-10">
              Fue por una <span className="font-semibold text-pink-600">casualidad</span> que nos conocimos, 
              entre su grupo de amigas y el mío. En ese momento mágico del verano, 
              algo especial comenzó a florecer.
            </p>
            
            <div className="pl-10 bg-gradient-to-r from-pink-100 to-rose-100 p-6 rounded-2xl border-l-4 border-red-400">
              <p className="text-xl italic text-red-700">
                "Me encantó su forma de ser, era única cuando la conocí"
              </p>
            </div>
            
            <p className="pl-10">
              Desde ese día en la playa, cada momento juntos ha sido especial. 
              Carmen, tu personalidad única me conquistó desde el primer instante, 
              y cada día que pasa me enamoro más de ti.
            </p>
          </div>
        </div>
      </section>

      {/* Galería de Fotos */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-red-600 animate-slide-up" style={{ fontFamily: "'Playfair Display', serif" }}>
          Nuestros Momentos
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {photos.map((photo, index) => (
            <div 
              key={photo.id}
              className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] animate-fade-in border-4 border-pink-200 bg-white"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Foto */}
              <div className="relative aspect-square w-full">
                <Image
                  src={photo.src}
                  alt={`Momento ${photo.id}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              
              {/* Texto debajo de la foto */}
              <div className="p-6 bg-gradient-to-br from-pink-50 to-rose-50">
                <p className="text-gray-700 text-base leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mensaje de Amor */}
      <section className="max-w-4xl mx-auto px-6 py-16 mb-16">
        <div className="relative">
          {/* Corazones decorativos */}
          <Heart className="absolute -top-6 -left-6 w-16 h-16 text-pink-300 animate-pulse-slow" fill="currentColor" />
          <Heart className="absolute -bottom-6 -right-6 w-16 h-16 text-red-300 animate-pulse-slow" fill="currentColor" style={{ animationDelay: '1s' }} />
          
          <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl shadow-2xl p-10 md:p-16 text-white animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              Para ti, Carmen
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20">
                <p className="text-center text-xl italic">
                  "Aquí irá tu mensaje de amor personalizado..."
                </p>
                <p className="text-center mt-4 text-white/80">
                  (Añade tu carta cuando la tengas lista 💕)
                </p>
              </div>
              
              <p className="text-center text-2xl mt-8">
                Con todo mi amor,
              </p>
              <p className="text-center text-3xl font-bold" style={{ fontFamily: "'Dancing Script', cursive" }}>
                Dani ❤️
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer romántico */}
      <footer className="text-center py-12 px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-6 h-6 text-red-500 animate-pulse" fill="currentColor" />
          <p className="text-xl text-rose-600" style={{ fontFamily: "'Dancing Script', cursive" }}>
            Feliz San Valentín 2026
          </p>
          <Heart className="w-6 h-6 text-red-500 animate-pulse" fill="currentColor" />
        </div>
        <p className="text-gray-500 text-sm">
          Con amor para Carmen 💕
        </p>
      </footer>

      {/* CSS personalizado */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Dancing+Script:wght@700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
        
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        
        :global(.animate-float) {
          animation: float linear infinite;
        }
        
        :global(.animate-fade-in) {
          animation: fade-in 1s ease-out forwards;
        }
        
        :global(.animate-slide-up) {
          animation: slide-up 1s ease-out forwards;
          opacity: 0;
        }
        
        :global(.animate-pulse-slow) {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
