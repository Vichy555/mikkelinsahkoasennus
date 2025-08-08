import React from 'react';
import { Users, Award, Clock, Heart } from 'lucide-react';

const Values: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: 'Laatu',
      description: 'Jokainen projektimme toteutetaan korkeimpien laatustandardien mukaisesti. Käytämme vain hyväksi havaittuja materiaaleja ja menetelmiä.'
    },
    {
      icon: Clock,
      title: 'Luotettavuus',
      description: 'Pidämme kiinni sovituista aikatauluista ja lupaamme vain sen, minkä voimme pitää. Asiakkaiden luottamus on meille tärkeintä.'
    },
    {
      icon: Users,
      title: 'Ammattitaito',
      description: 'Kokeneita sähköasentajia, jotka pysyvät ajan tasalla alan uusimmista tekniikoista ja määräyksistä.'
    },
    {
      icon: Heart,
      title: 'Asiakaslähtöisyys',
      description: 'Kuuntelemme asiakkaidemme tarpeita ja räätälöimme ratkaisuja juuri heidän tarpeidensa mukaan.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-900 mb-12">
          Arvomme ohjaavat työtämme
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Values;