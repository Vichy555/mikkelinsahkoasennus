import React from 'react';
import { ArrowRight } from 'lucide-react';

const References: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Referenssit
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Olemme toteuttaneet satoja projekteja alueella – tutustu töihimme ja 
            näe millaista laatutyötä teemme.
          </p>
        </div>

        <div className="text-center">
          <button className="inline-flex items-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors duration-300">
            Katso kaikki referenssit
            <ArrowRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default References;