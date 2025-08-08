import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">MS</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Mikkelin Sähköasennus Oy</h3>
                <p className="text-gray-400">Luotettava sähköliike vuodesta 1998</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Tarjoamme ammattitaitoisia sähköasennuksia ja -urakoita Mikkelissä ja 
              koko Etelä-Savon alueella. Yli 25 vuoden kokemus takaa laadukkaan 
              ja luotettavan palvelun.
            </p>
            <div className="text-sm text-gray-400">
              Y-tunnus: 1483821-8
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Yhteystiedot</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-400" />
                <a 
                  href="tel:+358153379555" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  015 337 9555
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={18} className="text-green-400 mt-1" />
                <a 
                  href="mailto:markku.hakkarainen@msaoy.fi" 
                  className="text-gray-300 hover:text-white transition-colors break-all"
                >
                  markku.hakkarainen@msaoy.fi
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-yellow-400 mt-1" />
                <div className="text-gray-300">
                  <div>Teollisuuskatu 10</div>
                  <div>50130 Mikkeli</div>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours & Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Pääpalvelut</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Sähköasennukset</li>
              <li>• Sähköurakointi</li>
              <li>• Sähkösaneeraukset</li>
              <li>• ATK-asennukset</li>
              <li>• Suunnittelu</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Mikkelin Sähköasennus Oy. Kaikki oikeudet pidätetään.
            </div>
            <div className="flex space-x-6 text-sm">
              <button className="text-gray-400 hover:text-white transition-colors">
                Tietosuoja
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                Käyttöehdot
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;