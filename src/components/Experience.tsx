import React from 'react';

const Experience: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              Kokemusta ja osaamista
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Yrityksemme perustettiin vuonna 1998, ja olemme kasvaneet paikallisesta 
              sähköliikkeestä luotetuksi kumppaniksi niin yksityishenkilöille, yrityksille
              kuin taloyhtiöillekin. Meillä on kokemusta kaikenlaisista projekteista 
              pienistä kotitalouskorjauksista suuriin teollisuusasennuksiin.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Erikoisosaamisalueemme:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Uudisrakentamisen sähköistykset</li>
                  <li>• Vanhojen kiinteistöjen sähkösaneeraukset</li>
                  <li>• Teollisuuden sähköasennukset</li>
                  <li>• ATK- ja tietoliikenneasennukset</li>
                  <li>• Paloturvallisuusjärjestelmät</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Toiminta-alueemme:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Mikkeli ja lähikunnat</li>
                  <li>• Savonlinna</li>
                  <li>• Pieksämäki</li>
                  <li>• Joroinen</li>
                  <li>• Koko Etelä-Savon alue</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 p-6 bg-blue-50 rounded-xl">
              <p className="text-lg text-gray-700 font-medium">
                "Meille ei ole liian pientä tai liian suurta projektia. Teemme työmme 
                aina samalla huolellisuudella ja ammattitaidolla riippumatta 
                projektin koosta."
              </p>
              <p className="text-gray-600 mt-2">
                – Markku Hakkarainen, Toimitusjohtaja
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;