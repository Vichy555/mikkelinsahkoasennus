import React from 'react';
import { Phone, MessageSquare, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const trustPoints = [
    'Yli 25 vuotta kokemusta',
    'Toteutamme kaikki sähkötyöt – pienistä korjauksista suuriin urakoihin',
    'Paikallinen toimija – Mikkeli & Etelä-Savo',
    'Kotitalousvähennys hyödynnettävissä'
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent"></div>
      
      <div className="relative container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-4xl">
          {/* Main headline */}
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Sähköasennukset ja urakointi{' '}
            <span className="text-green-400">Mikkelissä & Etelä-Savossa</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 font-light">
            Luotettava sähköliike yli 25 vuoden kokemuksella – yksityisille, yrityksille ja taloyhtiöille.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#yhteystiedot"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <MessageSquare className="mr-2" size={20} />
              Pyydä tarjous
            </a>
            <a
              href="tel:+358153379555"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Phone className="mr-2" size={20} />
              Soita meille nyt
            </a>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trustPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-3 text-blue-100">
                <CheckCircle className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;