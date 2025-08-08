import React from 'react';
import { 
  Zap, 
  Settings, 
  HardHat, 
  RefreshCw, 
  Wifi, 
  Shield,
  ArrowRight 
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Zap,
      title: 'Sähköasennus',
      description: 'Asennustyöt uudis- ja saneerauskohteisiin ammattitaidolla ja luotettavasti.',
    },
    {
      icon: Settings,
      title: 'Sähkösuunnittelu',
      description: 'Toimiva ja turvallinen sähköjärjestelmä suunnittelusta toteutukseen.',
    },
    {
      icon: HardHat,
      title: 'Sähköurakointi',
      description: 'Kokonaisvaltaiset urakat urakkana tai laskutyönä – pienistä isoihin projekteihin.',
    },
    {
      icon: RefreshCw,
      title: 'Sähkösaneeraus',
      description: 'Päivitämme vanhat sähköjärjestelmät nykyisten standardien mukaisiksi.',
    },
    {
      icon: Wifi,
      title: 'ATK- ja teleasennukset',
      description: 'Valokuituverkot, laitekaapit, lähiverkot – suunnittelu ja asennus.',
    },
    {
      icon: Shield,
      title: 'Paloilmoitinjärjestelmät',
      description: 'Turvalliset ratkaisut asuinkiinteistöihin ja toimitiloihin.',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Palvelumme
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tarjoamme kattavat sähköpalvelut yksityisille, yrityksille ja taloyhtiöille 
            Mikkelissä ja koko Etelä-Savon alueella.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300">
            Lue lisää palveluista
            <ArrowRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;