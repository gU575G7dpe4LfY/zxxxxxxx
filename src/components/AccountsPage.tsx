import React, { useState, useEffect } from 'react';
import { ArrowLeft, KeyRound, UserCircle, Zap, ChevronRight, ShieldCheck, Clock, Star } from 'lucide-react';
import { PayPalLogo } from './PayPalLogo';
import { USDTLogo, XRPLogo, SolanaLogo, DogecoinLogo } from './CryptoLogos';

// Props pour la page des comptes
interface AccountsPageProps {
  onBack: () => void;
  onOrderClick: (service: string, platform: string, quantity: number, price: number) => void;
}

// Définition d'un produit
interface AccountProduct {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
  price: number;
  priceDisplay: string;
  platform: string;
  features: string[];
  popular?: boolean;
}

// Contenu de la nouvelle page
export const AccountsPage: React.FC<AccountsPageProps> = ({ onBack, onOrderClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Liste des produits (comptes et tokens)
  const products: AccountProduct[] = [
    {
      id: 'discord-token',
      icon: KeyRound,
      title: 'TOKENS DISCORD',
      subtitle: 'Vérifiés (Email + Tél)',
      price: 1.50,
      priceDisplay: '1.50€',
      platform: 'Discord',
      features: ['Format email:pass:token', 'Ancienneté 1 mois+', 'Avatar aléatoire'],
      popular: true,
    },
    // D'autres produits peuvent être ajoutés ici
  ];

  useEffect(() => {
    // Animation d'apparition
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleOrder = (product: AccountProduct) => {
    onOrderClick(product.title, product.platform, 1, product.price);
  };

  return (
    <div
      className="min-h-screen bg-black overflow-y-auto overflow-x-hidden relative"
      style={{
        scrollBehavior: 'smooth',
        scrollbarWidth: 'thin',
        scrollbarColor: '#FF0041 #000000',
        maxHeight: '100vh'
      }}
    >
        {/* Style de la scrollbar */}
        <style jsx>{`
            div::-webkit-scrollbar { width: 12px; }
            div::-webkit-scrollbar-track { background: #000000; border-radius: 6px; }
            div::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #FF0041, #FF1493); border-radius: 6px; border: 2px solid #000000; }
            div::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #FF0055, #FF1493); }
        `}</style>

        {/* Fond Matrix */}
        <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute inset-0 opacity-[0.015]">
                <div className="absolute inset-0 animate-matrix-grid" 
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,0,65,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,65,0.08) 1px, transparent 1px)`,
                        backgroundSize: '50px 50px'
                    }} />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-radial from-red-500/6 via-red-500/3 to-transparent blur-3xl animate-matrix-pulse" />
        </div>

        {/* Header (identique à ServicesPage mais sans la navigation des réseaux) */}
        <header className={`sticky top-0 z-30 bg-black/90 backdrop-blur-xl border-b border-red-400/20 transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
            <div className="max-w-7xl mx-auto p-4 lg:p-6">
                <div className="flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="group relative flex items-center gap-2 lg:gap-3 px-4 lg:px-6 py-2 lg:py-3 bg-black/60 backdrop-blur-xl border border-red-400/30 rounded-xl hover:border-red-400/60 text-red-400 font-mono font-bold tracking-wider text-sm lg:text-base transition-all duration-500 ease-out hover:text-white hover:scale-105 hover:bg-black/80 hover:shadow-lg hover:shadow-red-400/30"
                        style={{ textShadow: '0 0 10px #FF0041' }}
                    >
                        <ArrowLeft className="w-4 h-4 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:-translate-x-1" />
                        <span className="relative z-10 group-hover:animate-hack-glitch-smooth">RETOUR</span>
                    </button>
                    <div className="flex items-center gap-2 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300" style={{ backgroundColor: '#000000' }}>
                        <div className="text-blue-400 font-mono text-xs font-bold tracking-wide flex items-center gap-2" style={{ textShadow: '0 0 8px #0070F3' }}>
                            <span>PAIEMENT : PAYPAL</span>
                            <PayPalLogo className="w-4 h-4 text-blue-500" />
                            <span>| CRYPTOS</span>
                            <USDTLogo className="w-4 h-4 text-green-500" />
                            <XRPLogo className="w-4 h-4 text-gray-300" />
                            <SolanaLogo className="w-4 h-4 text-purple-400" />
                            <DogecoinLogo className="w-4 h-4 text-yellow-500" />
                        </div>
                    </div>
                    <div className="bg-black/30 backdrop-blur-sm rounded px-2 py-1 border border-pink-400/30 text-pink-300 text-xs font-mono tracking-wider font-bold hover:text-pink-100 hover:border-pink-400/60 transition-all duration-300" style={{ textShadow: '0 0 8px #FF1493, 0 0 16px #FF1493' }}>
                        matrix services v0.8
                    </div>
                </div>
            </div>
        </header>

        {/* Contenu principal */}
        <main className="relative z-10 pb-8">
            <section className={`text-center py-8 lg:py-12 px-4 transition-all duration-1000 ease-out delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="relative inline-block">
                    <h1 className="text-2xl lg:text-4xl xl:text-6xl font-bold font-mono text-white mb-4 tracking-tight" style={{ filter: 'drop-shadow(0 0 20px rgba(255,0,65,0.4))', textShadow: `0 0 30px rgba(255,255,255,0.5), 0 0 60px #FF004130` }}>
                        COMPTES & TOKENS
                    </h1>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 lg:w-24 h-1 bg-gradient-to-r from-transparent via-red-400 to-transparent rounded-full animate-pulse shadow-lg shadow-red-400/50" />
                </div>
                <p className="text-red-400 text-base lg:text-xl font-mono tracking-[0.2em] mt-6 opacity-90" style={{ textShadow: '0 0 15px #FF0041' }}>
                    Produits numériques de haute qualité
                </p>
            </section>

            {/* Grille des produits */}
            <section className={`pb-8 lg:pb-12 transition-all duration-1200 ease-out delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                <div className="max-w-7xl mx-auto px-4 lg:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {products.map((product, index) => (
                            <div
                                key={product.id}
                                className={`group relative bg-gradient-to-br from-black/95 via-gray-950/98 to-black/95 backdrop-blur-xl border rounded-xl p-4 lg:p-6 transition-all duration-500 ease-out hover:scale-105 animate-float-gentle will-change-transform ${product.popular ? 'border-red-400/50 shadow-xl shadow-red-400/20' : 'border-gray-600/30 hover:border-red-400/40'} hover:shadow-xl hover:shadow-red-400/15`}
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700">
                                    <div className="absolute inset-0 bg-gradient-to-br from-red-400/10 via-transparent to-red-400/10 rounded-2xl animate-matrix-warp animate-pulse-glow" />
                                </div>

                                <div className="relative z-10 flex flex-col h-full">
                                    {product.popular && (
                                      <div className="absolute top-0 right-0 -mt-3 -mr-3">
                                          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-mono text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-red-500/50 animate-pulse">
                                              POPULAIRE
                                          </div>
                                      </div>
                                    )}
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="p-3 bg-red-400/20 border border-red-400/40 rounded-lg">
                                                <product.icon className="w-6 h-6 text-red-400" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg lg:text-xl font-bold font-mono text-white tracking-wide">{product.title}</h3>
                                                <p className="text-sm text-red-400/80 font-mono">{product.subtitle}</p>
                                            </div>
                                        </div>
                                        <ul className="space-y-2 mb-6">
                                            {product.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-2 text-gray-300 font-mono text-sm">
                                                    <ShieldCheck className="w-4 h-4 text-red-400 flex-shrink-0" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-auto">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-gray-400 font-mono text-sm">Prix unitaire</span>
                                            <span className="text-2xl font-bold font-mono text-transparent bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text" style={{ filter: 'drop-shadow(0 0 8px rgba(255,0,65,0.4))' }}>
                                                {product.priceDisplay}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => handleOrder(product)}
                                            className="w-full py-3 bg-gradient-to-r from-gray-800/80 to-gray-900/80 border border-red-400/50 rounded-lg text-red-400 font-mono font-medium tracking-wide transition-all duration-500 ease-out hover:text-white hover:border-red-400/80 hover:bg-gradient-to-r hover:from-red-400/20 hover:to-red-400/20 hover:shadow-lg hover:shadow-red-400/30 active:scale-95 flex items-center justify-center gap-2 group/btn"
                                        >
                                            <Zap className="w-4 h-4 text-red-400 group-hover/btn:text-white transition-all duration-300" />
                                            <span>COMMANDER</span>
                                            <ChevronRight className="w-4 h-4 text-red-400 group-hover/btn:text-white transition-all duration-300 group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    </div>
  );
};