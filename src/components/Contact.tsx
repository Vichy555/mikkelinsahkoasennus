import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Tarvitsetko sähköurakoitsijaa?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ota yhteyttä ammattitaitoiseen sähköliikkeeseen – autamme kaikissa 
            sähköasennustarpeissasi nopeasti ja luotettavasti.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
          <a
            href="#yhteystiedot"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('yhteystiedot');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
          >
            <MessageSquare className="mr-2" size={20} />
            Pyydä tarjous
          </a>
          
          <a
            href="tel:+358153379555"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
          >
            <Phone className="mr-2" size={20} />
            Soita meille nyt
          </a>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600">
            Vastaamme puhelimeen arkisin klo 8-16 tai jätä viesti – otamme yhteyttä samana päivänä!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;