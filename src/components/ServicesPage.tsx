import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Eye, Users, Zap, Star, ChevronRight, Sparkles, Plus, Minus, Shield, CheckCircle, Lock, RefreshCw, Clock } from 'lucide-react';
import { TikTokLogo, YouTubeLogo, InstagramLogo, XLogo } from './SocialLogos';
import { PayPalLogo } from './PayPalLogo';
import { USDTLogo, XRPLogo, SolanaLogo, DogecoinLogo } from './CryptoLogos';

// Logo Discord personnalisé
const DiscordLogo: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
  </svg>
);

interface ServicesPageProps {
  onBack: () => void;
  onOrderClick: (service: string, platform: string, quantity: number, price: number) => void;
}

interface Service {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
  packages: {
    amount: string;
    price: string;
    popular?: boolean;
  }[];
  pricePerUnit: number; // Prix pour 1 unité (en euros)
  minQuantity: number;
  maxQuantity: number;
  step: number;
  variants?: {
    id: string;
    name: string;
    priceMultiplier: number;
    description: string;
  }[];
}

interface SocialNetwork {
  id: string;
  name: string;
  logo: React.ComponentType<{ className?: string }>;
  color: string;
  gradient: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onBack, onOrderClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState<string>('tiktok');
  const [selectedService, setSelectedService] = useState<string>('views');
  const [hoveredPackage, setHoveredPackage] = useState<string | null>(null);
  const [matrixRain, setMatrixRain] = useState<Array<{id: number, x: number, delay: number, duration: number}>>([]);
  const [glitchActive, setGlitchActive] = useState(false);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [customQuantity, setCustomQuantity] = useState<number>(1000);
  const [quantityError, setQuantityError] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  // Initialiser la quantité personnalisée avec les bonnes valeurs minimales
  useEffect(() => {
    // Démarrer avec un champ vide
    setCustomQuantity(0);
    setInputValue('');
    setQuantityError('');
  }, []);

  // Réseaux sociaux avec leurs logos et couleurs
  const socialNetworks: SocialNetwork[] = [
    {
      id: 'tiktok',
      name: 'TikTok',
      logo: TikTokLogo,
      color: '#FF0050',
      gradient: 'from-pink-500 to-red-500'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      logo: YouTubeLogo,
      color: '#FF0000',
      gradient: 'from-red-500 to-red-600'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      logo: InstagramLogo,
      color: '#E4405F',
      gradient: 'from-purple-500 via-pink-500 to-orange-500'
    },
    {
      id: 'x',
      name: 'X (Twitter)',
      logo: XLogo,
      color: '#1DA1F2',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      id: 'discord',
      name: 'Discord',
      logo: DiscordLogo,
      color: '#5865F2',
      gradient: 'from-indigo-500 to-purple-600'
    }
  ];

  // Services par réseau social avec prix réalistes
  const servicesByNetwork: Record<string, Service[]> = {
    tiktok: [
      {
        id: 'views',
        icon: Eye,
        title: 'VUES TIKTOK',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.0005, // 0.05 centimes par vue
        minQuantity: 100,
        maxQuantity: 999000000,
        step: 1,
        packages: [
          { amount: '1K', price: '0.50€' },
          { amount: '5K', price: '2.50€' },
          { amount: '10K', price: '5.00€', popular: true },
          { amount: '25K', price: '12.50€' },
          { amount: '50K', price: '25.00€' },
          { amount: '100K', price: '50.00€' }
        ]
      },
      {
        id: 'followers',
        icon: Users,
        title: 'FOLLOWERS TIKTOK',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.005, // 0.5 centimes par follower
        minQuantity: 10,
        maxQuantity: 5000000,
        step: 1,
        packages: [
          { amount: '100', price: '0.50€' },
          { amount: '500', price: '2.50€' },
          { amount: '1K', price: '5.00€', popular: true },
          { amount: '2.5K', price: '12.50€' },
          { amount: '5K', price: '25.00€' },
          { amount: '10K', price: '50.00€' }
        ]
      }
    ],
    youtube: [
      {
        id: 'views',
        icon: Eye,
        title: 'VUES YOUTUBE',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.0005,
        minQuantity: 100,
        maxQuantity: 999000000,
        step: 1,
        packages: [
          { amount: '1K', price: '0.50€' },
          { amount: '5K', price: '2.50€' },
          { amount: '10K', price: '5.00€', popular: true },
          { amount: '25K', price: '12.50€' },
          { amount: '50K', price: '25.00€' },
          { amount: '100K', price: '50.00€' }
        ]
      },
      {
        id: 'subscribers',
        icon: Users,
        title: 'FOLLOWERS YOUTUBE',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.005,
        minQuantity: 10,
        maxQuantity: 5000000,
        step: 1,
        packages: [
          { amount: '100', price: '0.50€' },
          { amount: '500', price: '2.50€' },
          { amount: '1K', price: '5.00€', popular: true },
          { amount: '2.5K', price: '12.50€' },
          { amount: '5K', price: '25.00€' },
          { amount: '10K', price: '50.00€' }
        ]
      }
    ],
    instagram: [
      {
        id: 'views',
        icon: Eye,
        title: 'VUES INSTAGRAM',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.0005,
        minQuantity: 100,
        maxQuantity: 999000000,
        step: 1,
        packages: [
          { amount: '1K', price: '0.50€' },
          { amount: '5K', price: '2.50€' },
          { amount: '10K', price: '5.00€', popular: true },
          { amount: '25K', price: '12.50€' },
          { amount: '50K', price: '25.00€' },
          { amount: '100K', price: '50.00€' }
        ]
      },
      {
        id: 'followers',
        icon: Users,
        title: 'FOLLOWERS INSTAGRAM',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.005,
        minQuantity: 10,
        maxQuantity: 5000000,
        step: 1,
        packages: [
          { amount: '100', price: '0.50€' },
          { amount: '500', price: '2.50€' },
          { amount: '1K', price: '5.00€', popular: true },
          { amount: '2.5K', price: '12.50€' },
          { amount: '5K', price: '25.00€' },
          { amount: '10K', price: '50.00€' }
        ]
      }
    ],
    x: [
      {
        id: 'views',
        icon: Eye,
        title: 'VUES X (TWITTER)',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.0005,
        minQuantity: 100,
        maxQuantity: 999000000,
        step: 1,
        packages: [
          { amount: '1K', price: '0.50€' },
          { amount: '5K', price: '2.50€' },
          { amount: '10K', price: '5.00€', popular: true },
          { amount: '25K', price: '12.50€' },
          { amount: '50K', price: '25.00€' },
          { amount: '100K', price: '50.00€' }
        ]
      },
      {
        id: 'followers',
        icon: Users,
        title: 'FOLLOWERS X',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.005,
        minQuantity: 10,
        maxQuantity: 5000000,
        step: 1,
        packages: [
          { amount: '100', price: '0.50€' },
          { amount: '500', price: '2.50€' },
          { amount: '1K', price: '5.00€', popular: true },
          { amount: '2.5K', price: '12.50€' },
          { amount: '5K', price: '25.00€' },
          { amount: '10K', price: '50.00€' }
        ]
      }
    ],
    discord: [
      {
        id: 'members',
        icon: Users,
        title: 'MEMBRES DISCORD',
        subtitle: 'Bots HQ',
        pricePerUnit: 0.008, // Prix de base pour membres déconnectés
        minQuantity: 10,
        maxQuantity: 100000,
        step: 1,
        variants: [
          {
            id: 'offline',
            name: 'MEMBRES DÉCONNECTÉS',
            priceMultiplier: 1,
            description: 'Membres standards (déconnectés)'
          },
          {
            id: 'online',
            name: 'MEMBRES CONNECTÉS',
            priceMultiplier: 1.5,
            description: 'Membres premium (connectés) - Plus chers'
          }
        ],
        packages: [
          { amount: '50', price: '0.40€' },
          { amount: '100', price: '0.80€' },
          { amount: '250', price: '2.00€', popular: true },
          { amount: '500', price: '4.00€' },
          { amount: '1K', price: '8.00€' },
          { amount: '2K', price: '16.00€' }
        ]
      }
    ]
  };

  // Initialisation des animations Matrix
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    
    // Génération de la pluie Matrix réduite pour les performances
    const rainDrops = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 2
    }));
    setMatrixRain(rainDrops);

    // Animation de glitch périodique moins fréquente
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 100);
    }, 15000 + Math.random() * 10000);

    // Animation scanline optimisée
    const scanlineInterval = setInterval(() => {
      setScanlinePosition(prev => (prev + 0.5) % 100);
    }, 150);

    return () => {
      clearTimeout(timer);
      clearInterval(glitchInterval);
      clearInterval(scanlineInterval);
    };
  }, []);

  const currentServices = servicesByNetwork[selectedNetwork] || [];
  const currentService = currentServices.find(s => s.id === selectedService) || currentServices[0];
  const currentNetwork = socialNetworks.find(n => n.id === selectedNetwork);

  const handleNetworkChange = (networkId: string) => {
    if (networkId === selectedNetwork) return;
    setSelectedNetwork(networkId);
    // Reset au premier service du nouveau réseau
    const newServices = servicesByNetwork[networkId] || [];
    if (newServices.length > 0) {
      setSelectedService(newServices[0].id);
    }
  };

  const handleServiceChange = (serviceId: string) => {
    if (serviceId === selectedService) return;
    setSelectedService(serviceId);
  };

  // Reset la quantité lors du changement de service
  useEffect(() => {
    // Reset à vide lors du changement de service
    setCustomQuantity(0);
    setInputValue('');
    setQuantityError('');
    // Sélectionner automatiquement la première variante si elle existe
    if (currentService?.variants && currentService.variants.length > 0) {
      setSelectedVariant(currentService.variants[0].id);
    } else {
      setSelectedVariant('');
    }
  }, [currentService?.id]);

  const calculatePrice = (quantity: number) => {
    if (!currentService) return '0.00€';
    if (quantity === 0) return '0.00€';
    
    let finalPricePerUnit = currentService.pricePerUnit;
    
    // Appliquer le multiplicateur de variante si applicable
    if (currentService.variants && selectedVariant) {
      const variant = currentService.variants.find(v => v.id === selectedVariant);
      if (variant) {
        finalPricePerUnit = currentService.pricePerUnit * variant.priceMultiplier;
      }
    }
    
    const price = quantity * finalPricePerUnit;
    return `${price.toFixed(2)}€`;
  };

  const calculatePackagePrice = (basePrice: string, variant?: { priceMultiplier: number }) => {
    if (!variant) return basePrice;
    const numericPrice = parseFloat(basePrice.replace('€', ''));
    const newPrice = numericPrice * variant.priceMultiplier;
    return `${newPrice.toFixed(2)}€`;
  };

  const formatQuantity = (quantity: number) => {
    if (quantity >= 1000000) {
      return `${(quantity / 1000000).toFixed(1)}M`;
    } else if (quantity >= 1000) {
      return `${(quantity / 1000).toFixed(0)}K`;
    }
    return quantity.toString();
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!currentService) return;
    
    const value = e.target.value;
    setInputValue(value);
    
    // Effacer l'erreur lors de la saisie
    if (quantityError) {
      setQuantityError('');
    }
    
    // Permettre une chaîne vide pendant la saisie
    if (value === '') {
      setCustomQuantity(0);
      return;
    }
    
    // Convertir en nombre et valider
    const numericValue = parseInt(value, 10);
    
    // Vérifier si c'est un nombre valide
    if (isNaN(numericValue)) {
      return; // Ne pas mettre à jour si ce n'est pas un nombre
    }
    
    // Permettre toute valeur entre 0 et max, sans forcer le minimum
    const clampedValue = Math.max(0, Math.min(currentService.maxQuantity, numericValue));
    
    setCustomQuantity(clampedValue);
  };

  const handleCustomOrder = () => {
    if (!currentService || !currentNetwork) return;

    // Vérifier si la quantité respecte le minimum requis
    if (customQuantity < currentService.minQuantity) {
      const minRequired = currentService.minQuantity;
      const serviceType = currentService.id === 'views' ? 'vues' :
                       currentService.id === 'subscribers' ? 'abonnés' :
                       currentService.id === 'members' ? 'membres' : 'followers';

      setQuantityError(`Quantité minimum requise : ${minRequired} ${serviceType}`);
      return;
    }

    if (customQuantity === 0) {
      setQuantityError('Veuillez saisir une quantité');
      return;
    }

    // Effacer l'erreur et procéder à la commande
    setQuantityError('');

    // Calculer le prix en tant que nombre
    let finalPricePerUnit = currentService.pricePerUnit;
    if (currentService.variants && selectedVariant) {
      const variant = currentService.variants.find(v => v.id === selectedVariant);
      if (variant) {
        finalPricePerUnit = currentService.pricePerUnit * variant.priceMultiplier;
      }
    }
    const price = customQuantity * finalPricePerUnit;

    // Déterminer le nom du service
    let serviceName = currentService.title;
    if (currentService.variants && selectedVariant) {
      const variant = currentService.variants.find(v => v.id === selectedVariant);
      if (variant) {
        serviceName = variant.name; // Utiliser le nom de la variante pour plus de clarté
      }
    }

    // Appeler la fonction de redirection vers la page de paiement
    onOrderClick(
      serviceName,
      currentNetwork.name,
      customQuantity,
      price
    );
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-black overflow-y-auto overflow-x-hidden relative"
      style={{ 
        scrollBehavior: 'smooth',
        scrollbarWidth: 'thin',
        scrollbarColor: '#FF0041 #000000',
        maxHeight: '100vh'
      }}
    >
      {/* Style pour la scrollbar optimisé */}
      <style jsx>{`
        div::-webkit-scrollbar {
          width: 12px;
        }
        div::-webkit-scrollbar-track {
          background: #000000;
          border-radius: 6px;
        }
        div::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #FF0041, #00FFFF);
          border-radius: 6px;
          border: 2px solid #000000;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #FF0055, #00FFFF);
        }
        div::-webkit-scrollbar-corner {
          background: #000000;
        }
      `}</style>

      {/* Fond Matrix Web3 optimisé et fixe */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Grille Matrix dynamique */}
        <div className="absolute inset-0 opacity-[0.015]">
          <div className="absolute inset-0 animate-matrix-grid" 
               style={{
                 backgroundImage: `
                   linear-gradient(rgba(0,255,65,0.08) 1px, transparent 1px),
                   linear-gradient(90deg, rgba(0,255,65,0.08) 1px, transparent 1px)
                 `,
                 backgroundSize: '50px 50px'
               }} />
        </div>

        {/* Pluie Matrix réduite pour les performances */}
        <div className="absolute inset-0 overflow-hidden">
          {matrixRain.map((drop) => (
            <div
              key={drop.id}
              className="absolute text-green-400/10 font-mono text-xs font-bold animate-matrix-data-stream"
              style={{
                left: `${drop.x}%`,
                animationDelay: `${drop.delay}s`,
                animationDuration: `${drop.duration}s`,
                textShadow: '0 0 6px #00FF41'
              }}
            >
              {['0', '1', 'X', '#'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>

        {/* Scanline globale */}
        <div 
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent blur-sm"
          style={{
            top: `${scanlinePosition}%`,
            boxShadow: '0 0 10px #00FFFF'
          }}
        />

        {/* Gradient central adaptatif */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                        w-[800px] h-[500px] bg-gradient-radial from-cyan-400/6 via-cyan-400/3 to-transparent 
                        blur-3xl animate-matrix-pulse" />

        {/* Effet de glitch global */}
        {glitchActive && (
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-transparent to-cyan-400/5 
                         animate-hack-glitch-intense" />
        )}
      </div>

      {/* Header fixe optimisé */}
      <header className={`sticky top-0 z-30 bg-black/90 backdrop-blur-xl border-b border-cyan-400/20 
                         transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
        <div className="max-w-7xl mx-auto p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4 lg:mb-6">
            <button
              onClick={onBack}
              className="group relative flex items-center gap-2 lg:gap-3 px-4 lg:px-6 py-2 lg:py-3 bg-black/60 backdrop-blur-xl
                        border border-cyan-400/30 rounded-xl hover:border-cyan-400/60 overflow-hidden
                        text-cyan-400 font-mono font-bold tracking-wider text-sm lg:text-base
                        transition-all duration-500 ease-out
                        hover:text-white hover:scale-105 hover:bg-black/80
                        hover:shadow-lg hover:shadow-cyan-400/30"
              style={{ textShadow: '0 0 10px #00FFFF' }}
            >
              {/* Effet Matrix au hover */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-cyan-400/20 to-cyan-400/10 animate-matrix-warp" />
                
                {/* Particules d'énergie */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-0.5 h-0.5 bg-cyan-400/70 rounded-full animate-energy-particles"
                    style={{
                      left: `${10 + Math.random() * 80}%`,
                      top: `${10 + Math.random() * 80}%`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: `${1.5}s`
                    }}
                  />
                ))}
                
                {/* Lignes de scan */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent
                               animate-shimmer" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent
                               animate-shimmer" style={{ animationDelay: '0.5s' }} />
              </div>
              
              <ArrowLeft className="w-4 h-4 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="relative z-10 group-hover:animate-hack-glitch-smooth">RETOUR</span>
            </button>

            {/* Moyens de paiement dans le header */}
            <div className="flex items-center gap-2 backdrop-blur-sm rounded-lg px-3 py-1.5
                           border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300"
                 style={{ backgroundColor: '#000000' }}>
              <div className="text-blue-400 font-mono text-xs font-bold tracking-wide flex items-center gap-2"
                   style={{ textShadow: '0 0 8px #0070F3' }}>
                <span>MOYENS DE PAIEMENT ACCEPTÉS : PAYPAL</span>
                <PayPalLogo className="w-4 h-4 text-blue-500" />
                <span> CRYPTOS</span>
                <USDTLogo className="w-4 h-4 text-green-500" />
                <XRPLogo className="w-4 h-4 text-gray-300" />
                <SolanaLogo className="w-4 h-4 text-purple-400" />
                <DogecoinLogo className="w-4 h-4 text-yellow-500" />
              </div>
            </div>

      <div className="bg-black/30 backdrop-blur-sm rounded px-2 py-1 border border-pink-400/30
                            text-pink-300 text-xs font-mono tracking-wider font-bold
                            hover:text-pink-100 hover:border-pink-400/60 transition-all duration-300"
                 style={{
                   textShadow: '0 0 8px #FF1493, 0 0 16px #FF1493'
                 }}>
              matrix services v0.8
            </div>
          </div>

          {/* Navigation par réseaux sociaux */}
          <div className="flex justify-center">
            <div className="flex bg-black/70 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-1 lg:p-2 
                           shadow-2xl shadow-cyan-400/10 overflow-x-auto max-w-full">
              {socialNetworks.map((network) => {
                const LogoComponent = network.logo;
                return (
                <button
                  key={network.id}
                  onClick={() => handleNetworkChange(network.id)}
                  className={`relative flex items-center gap-2 lg:gap-3 px-3 lg:px-6 py-2 lg:py-4 rounded-xl font-mono font-bold text-sm lg:text-base
                             transition-all duration-700 ease-out group overflow-hidden whitespace-nowrap flex-shrink-0
                             ${selectedNetwork === network.id 
                               ? `bg-gradient-to-r ${network.gradient} text-white shadow-lg` 
                               : 'text-cyan-400/80 hover:text-white hover:bg-black/60'}`}
                  style={{
                    textShadow: selectedNetwork === network.id ? '0 0 10px rgba(255,255,255,0.8)' : '0 0 8px #00FFFF',
                    minWidth: 'fit-content'
                  }}
                >
                  {/* Effet de fond Matrix */}
                  {selectedNetwork === network.id && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 animate-matrix-warp" />
                      <div className="absolute inset-0 border border-white/20 rounded-xl animate-matrix-border-scan" />
                    </>
                  )}

                  <LogoComponent className="w-5 h-5 lg:w-7 lg:h-7" />
                  <span className="tracking-[0.1em] font-bold hidden sm:inline">{network.name}</span>

                  {/* Particules au hover */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-cyan-400/60 rounded-full animate-energy-particles"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    ))}
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Contenu principal scrollable */}
      <main className="relative z-10 pb-8">
        {/* Navigation services */}
        {currentServices.length > 0 && (
          <section className={`px-4 lg:px-6 py-6 lg:py-8 transition-all duration-1200 ease-out delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="max-w-6xl mx-auto flex justify-center">
              <div className="flex bg-black/60 backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-1 lg:p-2 
                             shadow-xl shadow-cyan-400/10 overflow-x-auto max-w-full">
                {currentServices.map((service) => {
                  const IconComponent = service.icon;
                  // Adapter le texte selon le service et le réseau
                  const getServiceLabel = () => {
                    if (selectedNetwork === 'discord' && service.id === 'members') {
                      return 'MEMBRES';
                    }
                    if (service.id === 'views') {
                      return 'VUES';
                    }
                    if (service.id === 'followers' || service.id === 'subscribers') {
                      return 'FOLLOWERS';
                    }
                    return service.title.split(' ')[0];
                  };
                  
                  return (
                    <button
                      key={service.id}
                      onClick={() => handleServiceChange(service.id)}
                      className={`relative flex items-center gap-2 lg:gap-3 px-4 lg:px-8 py-2 lg:py-4 rounded-xl font-mono font-bold text-sm lg:text-lg
                                 transition-all duration-700 ease-out group overflow-hidden whitespace-nowrap flex-shrink-0
                                 ${selectedService === service.id 
                                   ? 'bg-gradient-to-r from-cyan-400/20 to-red-400/20 text-white border border-cyan-400/40' 
                                   : 'text-cyan-400/80 hover:text-white hover:bg-black/60'}`}
                      style={{
                        textShadow: selectedService === service.id ? '0 0 15px #FFFFFF' : '0 0 10px #00FFFF',
                        minWidth: 'fit-content'
                      }}
                    >
                      <IconComponent className={`w-4 h-4 lg:w-6 lg:h-6 transition-all duration-500 ${selectedService === service.id ? 'text-cyan-400' : 'group-hover:text-cyan-400'}`} />
                      <span className="tracking-[0.1em]">{getServiceLabel()}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {currentService && (
          <>
            {/* Titre du service actuel */}
            <section className={`text-center py-8 lg:py-12 px-4 transition-all duration-1000 ease-out delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative inline-block">
              <h1 className="text-2xl lg:text-4xl xl:text-6xl font-bold font-mono text-white mb-4 tracking-tight"
                  style={{ 
                    textShadow: `0 0 30px rgba(255,255,255,0.5), 0 0 60px #00FFFF30`,
                    filter: 'drop-shadow(0 0 20px rgba(0,255,255,0.4))'
                  }}>
                {currentService.title}
              </h1>
              
              {/* Ligne de scan sous le titre */}
              <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 lg:w-24 h-1 
                             bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full
                             animate-pulse shadow-lg shadow-cyan-400/50`} />
            </div>
            
            <p className="text-cyan-400 text-base lg:text-xl font-mono tracking-[0.2em] mt-6 opacity-90"
               style={{ textShadow: '0 0 15px #00FFFF' }}>
              {currentService.subtitle}
            </p>
          </section>
          </>
        )}

        {/* Packages */}
        {currentService && (
          <section className={`pb-8 lg:pb-12 transition-all duration-1200 ease-out delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              {/* Packages prédéfinis */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4 mb-8 lg:mb-12">
                {currentService.packages.map((pkg, index) => (
                  <div
                    key={pkg.amount}
                    className={`group relative bg-gradient-to-br from-black/95 via-gray-950/98 to-black/95 
                               backdrop-blur-xl border rounded-xl p-3 lg:p-4 cursor-pointer
                               transition-all duration-500 ease-out hover:scale-105
                               animate-float-gentle will-change-transform
                               ${pkg.popular 
                                 ? 'border-red-400/50 shadow-xl shadow-red-400/20' 
                                 : 'border-gray-600/30 hover:border-red-400/40'}
                               hover:shadow-xl hover:shadow-red-400/15
                               hover:animate-hover-bounce`}
                    onMouseEnter={() => setHoveredPackage(pkg.amount)}
                    onMouseLeave={() => setHoveredPackage(null)}
                    style={{ 
                      transitionDelay: `${index * 50}ms`,
                      animationDelay: `${index * 0.2}s`
                    }}
                  >

                    {/* Effet Matrix au hover */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700">
                      <div className="absolute inset-0 bg-gradient-to-br from-red-400/10 via-transparent to-red-400/10 rounded-2xl animate-matrix-warp animate-pulse-glow" />
                      
                      {/* Lignes de scan */}
                      <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-red-400/80 to-transparent
                                       top-0 animate-shimmer" 
                             style={{
                               background: 'linear-gradient(90deg, transparent 0%, #FF0041 50%, transparent 100%)',
                               backgroundSize: '200% 100%'
                             }} />
                        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-red-400/80 to-transparent
                                       bottom-0 animate-shimmer"
                             style={{
                               background: 'linear-gradient(90deg, transparent 0%, #FF0041 50%, transparent 100%)',
                               backgroundSize: '200% 100%',
                               animationDelay: '1s'
                             }} />
                      </div>
                      
                      {/* Particules flottantes */}
                    </div>

                    {/* Contenu du package */}
                    <div className="relative z-10 text-center">
                      {/* Prix */}
                      <div className="mb-2 lg:mb-3">
                        <div className={`text-lg lg:text-2xl font-bold text-transparent bg-gradient-to-r ${currentNetwork?.gradient || 'from-cyan-400 to-red-400'} bg-clip-text mb-1`}
                             style={{ 
                               filter: 'drop-shadow(0 0 8px rgba(0,255,255,0.3))'
                             }}>
                          {currentService.variants && selectedVariant 
                            ? calculatePackagePrice(pkg.price, currentService.variants.find(v => v.id === selectedVariant))
                            : pkg.price}
                        </div>
                        
                        <div className="text-base lg:text-xl font-bold text-white/90 mb-1">
                          {pkg.amount}
                        </div>
                        
                        <div className="text-gray-400 font-mono text-xs tracking-wide">
                          {currentService.id === 'views' ? 'VUES' : 
                           currentService.id === 'subscribers' ? 'ABONNÉS' : 
                           currentService.id === 'members' ? 'MEMBRES' : 'FOLLOWERS'}
                        </div>
                      </div>

                      {/* Bouton d'action */}
                      <button className="relative w-full py-1.5 lg:py-2 bg-gradient-to-r from-gray-800/80 to-gray-900/80 
                                       border border-red-400/50 rounded-lg overflow-hidden
                                       text-red-400 font-mono font-medium text-xs lg:text-sm tracking-wide
                                       transition-all duration-500 ease-out 
                                       hover:text-white hover:border-red-400/80 hover:bg-gradient-to-r hover:from-red-400/20 hover:to-red-400/20
                                       hover:shadow-lg hover:shadow-red-400/30
                                       active:scale-95 flex items-center justify-center gap-1 lg:gap-2 group/btn
                                       will-change-transform">
                        
                        <Zap className="w-3 h-3 text-red-400 group-hover/btn:text-white transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-12" />
                        <span className="relative z-10">COMMANDER</span>
                        <ChevronRight className="w-3 h-3 text-red-400 group-hover/btn:text-white transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:scale-110" />
                      </button>
                    </div>

                    {/* Effet subtil pour le package recommandé */}
                  </div>
                ))}
              </div>

              {/* Sélecteur de variante pour Discord */}
              {currentService?.variants && (
                <div className="mb-8 lg:mb-12">
                  <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-6">
                      <h3 className="text-lg lg:text-xl font-bold font-mono text-white mb-2 tracking-[0.1em]"
                          style={{ textShadow: '0 0 15px rgba(255,255,255,0.5)' }}>
                        TYPE DE MEMBRES
                      </h3>
                      <p className="text-cyan-400/80 font-mono text-sm tracking-wider">
                        Choisissez le type de membres Discord
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentService.variants.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() => setSelectedVariant(variant.id)}
                          className={`group relative p-4 lg:p-6 rounded-xl border transition-all duration-500 ease-out
                                     hover:scale-105 will-change-transform overflow-hidden
                                     ${selectedVariant === variant.id
                                       ? 'bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border-indigo-400/60 shadow-xl shadow-indigo-400/20'
                                       : 'bg-black/60 border-gray-600/30 hover:border-indigo-400/40 hover:bg-black/80'}`}
                        >
                          {/* Effet Matrix au hover */}
                          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 via-transparent to-purple-400/10 rounded-xl animate-matrix-warp" />
                            
                            {/* Particules Discord */}
                            {[...Array(4)].map((_, i) => (
                              <div
                                key={i}
                                className="absolute w-1 h-1 bg-indigo-400/60 rounded-full animate-energy-particles"
                                style={{
                                  left: `${20 + Math.random() * 60}%`,
                                  top: `${20 + Math.random() * 60}%`,
                                  animationDelay: `${i * 0.1}s`
                                }}
                              />
                            ))}
                          </div>

                          <div className="relative z-10 text-center">
                            {/* Icône selon le type */}
                            <div className="mb-3">
                              {variant.id === 'online' ? (
                                <div className="w-12 h-12 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-full 
                                               flex items-center justify-center shadow-lg shadow-green-400/30">
                                  <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                                </div>
                              ) : (
                                <div className="w-12 h-12 mx-auto bg-gradient-to-br from-gray-400 to-gray-600 rounded-full 
                                               flex items-center justify-center shadow-lg shadow-gray-400/30">
                                  <div className="w-3 h-3 bg-white rounded-full opacity-50" />
                                </div>
                              )}
                            </div>

                            <h4 className={`font-mono font-bold text-base lg:text-lg mb-2 tracking-wide
                                           ${selectedVariant === variant.id ? 'text-white' : 'text-gray-300'}`}>
                              {variant.name}
                            </h4>
                            
                            <p className={`font-mono text-xs lg:text-sm mb-3 leading-relaxed
                                          ${selectedVariant === variant.id ? 'text-indigo-300' : 'text-gray-500'}`}>
                              {variant.description}
                            </p>

                            {/* Prix multiplier */}
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold
                                            ${variant.id === 'online' 
                                              ? 'bg-orange-400/20 text-orange-300 border border-orange-400/30' 
                                              : 'bg-green-400/20 text-green-300 border border-green-400/30'}`}>
                              {variant.id === 'online' ? (
                                <>
                                  <Sparkles className="w-3 h-3" />
                                  +50%
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="w-3 h-3" />
                                  PRIX STANDARD
                                </>
                              )}
                            </div>
                          </div>

                          {/* Indicateur de sélection */}
                          {selectedVariant === variant.id && (
                            <div className="absolute top-2 right-2">
                              <div className="w-6 h-6 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full 
                                             flex items-center justify-center shadow-lg shadow-indigo-400/50">
                                <CheckCircle className="w-4 h-4 text-white" />
                              </div>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Explication des prix */}
                    <div className="mt-6 text-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-sm 
                                     border border-indigo-400/30 rounded-lg">
                        <Users className="w-4 h-4 text-indigo-400" />
                        <span className="text-indigo-400 font-mono text-sm">
                          {selectedVariant === 'online' 
                            ? 'Membres connectés (+50%)'
                            : 'Membres déconnectés'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Section personnalisée */}
              <div className="bg-gradient-to-br from-black/95 via-gray-950/98 to-black/95 backdrop-blur-xl 
                             border border-cyan-400/30 rounded-2xl p-6 lg:p-8 shadow-2xl shadow-cyan-400/10
                             will-change-transform">
                <div className="text-center mb-6">
                  <h3 className="text-xl lg:text-2xl font-bold font-mono text-white mb-2 tracking-[0.1em]"
                      style={{ textShadow: '0 0 15px rgba(255,255,255,0.5)' }}>
                    QUANTITÉ PERSONNALISÉE
                  </h3>
                  <p className="text-cyan-400/80 font-mono text-sm tracking-wider animate-pulse">
                    Choisissez votre quantité exacte
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  {/* Input de quantité */}
                  <div className="mb-4">
                    <input
                      type="number"
                      value={inputValue}
                      onChange={handleQuantityChange}
                      min={0}
                      max={currentService?.maxQuantity || 100000}
                      placeholder="Entrez la quantité"
                      className={`w-full px-4 py-3 bg-black/70 border rounded-lg
                               text-white font-mono text-center text-xl font-bold
                               focus:outline-none focus:ring-2 transition-all duration-500
                               hover:scale-102 focus:scale-105 will-change-transform
                               ${quantityError 
                                 ? 'border-red-400/60 focus:border-red-400/80 focus:ring-red-400/20 hover:border-red-400/70' 
                                 : 'border-cyan-400/30 focus:border-cyan-400/60 focus:ring-cyan-400/20 hover:border-cyan-400/50'}`}
                    />
                    <div className="text-center mt-2 text-gray-500 font-mono text-xs">
                      Min: {currentService?.minQuantity || 1} - Max: {formatQuantity(currentService?.maxQuantity || 100000)}
                    </div>
                    
                    {/* Message d'erreur */}
                    {quantityError && (
                      <div className="text-center mt-2 text-red-400 font-mono text-sm font-bold animate-pulse"
                           style={{ textShadow: '0 0 10px #FF0041' }}>
                        ⚠️ {quantityError}
                      </div>
                    )}
                  </div>

                  {/* Prix calculé */}
                  <div className="text-center mb-4">
                    <div className={`text-3xl font-bold text-transparent bg-gradient-to-r ${currentNetwork?.gradient || 'from-cyan-400 to-red-400'} bg-clip-text mb-1
                                   animate-pulse-glow transition-all duration-300 hover:scale-105 will-change-transform`}>
                      {calculatePrice(customQuantity)}
                    </div>
                    <div className="text-gray-400 font-mono text-xs animate-float-gentle">
                      {formatQuantity(customQuantity)} {currentService?.id === 'views' ? 'VUES' : 
                       currentService?.id === 'subscribers' ? 'ABONNÉS' : 
                       currentService?.id === 'members' ? 'MEMBRES' : 'FOLLOWERS'}
                    </div>
                  </div>

                  {/* Bouton commander */}
                  <button 
                    onClick={handleCustomOrder}
                    className="w-full py-3 bg-gradient-to-r from-cyan-400/20 to-cyan-400/20 
                                   border border-cyan-400/50 rounded-lg overflow-hidden
                                   text-white font-mono font-bold text-base tracking-wide
                                   transition-all duration-500 ease-out 
                                   hover:border-cyan-400/80 hover:bg-gradient-to-r hover:from-cyan-400/30 hover:to-cyan-400/30
                                   hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group/custom
                                   disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                                   animate-pulse-glow hover:animate-shimmer will-change-transform"
                  >
                    
                    <Zap className="w-4 h-4 transition-transform duration-300 group-hover/custom:scale-110 group-hover/custom:rotate-12" />
                    <span className="relative z-10">COMMANDER MAINTENANT</span>
                    <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover/custom:translate-x-1 group-hover/custom:scale-110" />
                  </button>
                </div>
              </div>

              {/* Section Garanties */}
              <section className="pb-8 lg:pb-12 transition-all duration-1200 ease-out delay-600 opacity-100 translate-y-0">
                <div className="max-w-7xl mx-auto px-4 lg:px-6 mt-8">
                  <div className="text-center mb-8 lg:mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full border-2 border-red-400/60 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                      </div>
                      <h2 className="text-3xl lg:text-4xl font-bold font-mono text-white tracking-[0.1em]"
                          style={{ textShadow: '0 0 20px rgba(255,255,255,0.8)' }}>
                        GARANTIES
                      </h2>
                      <div className="w-8 h-8 rounded-full border-2 border-red-400/60 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                      </div>
                    </div>
                    <p className="text-red-400/80 font-mono text-sm tracking-[0.2em]">
                      Bots
                    </p>
                  </div>

                  <div className="mt-8 lg:mt-12 bg-gradient-to-br from-black/95 via-gray-950/98 to-black/95 
                                 backdrop-blur-xl border border-red-400/30 rounded-2xl p-6 lg:p-8 
                                 shadow-2xl shadow-red-400/10">
                    
                    {/* Grille des garanties principales */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                      
                      {/* Livraison rapide */}
                      <div className="bg-black/60 backdrop-blur-sm border border-red-400/40 rounded-xl p-6">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 rounded-full border-2 border-red-400/50 flex items-center justify-center mb-4
                                         border-red-400/50">
                            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="10"/>
                              <polyline points="12,6 12,12 16,14"/>
                            </svg>
                          </div>
                          <h3 className="text-xl font-bold font-mono text-white mb-3 tracking-[0.1em]">
                            LIVRAISON RAPIDE
                          </h3>
                          <p className="text-red-400/80 font-mono text-sm leading-relaxed">
                            Démarrage sous 24h maximum<br/>
                            <span className="text-red-400/60">Temps moyen : 30 minutes</span>
                          </p>
                        </div>
                      </div>

                      {/* Haute qualité */}
                      <div className="bg-black/60 backdrop-blur-sm border border-red-400/40 rounded-xl p-6">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 rounded-full border-2 border-red-400/50 flex items-center justify-center mb-4
                                         border-red-400/50">
                            <svg className="w-8 h-8 text-red-400" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          </div>
                          <h3 className="text-xl font-bold font-mono text-white mb-3 tracking-[0.1em]">
                            HAUTE QUALITÉ
                          </h3>
                          <p className="text-red-400/80 font-mono text-sm leading-relaxed">
                            Comptes de bonne qualité ayant de l'ancienneté et des publications
                          </p>
                        </div>
                      </div>

                      {/* Support 24/7 */}
                      <div className="bg-black/60 backdrop-blur-sm border border-red-400/40 rounded-xl p-6
                                     md:col-span-2 lg:col-span-1">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 rounded-full border-2 border-red-400/50 flex items-center justify-center mb-4
                                         border-red-400/50">
                            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                            </svg>
                          </div>
                          <h3 className="text-xl font-bold font-mono text-white mb-3 tracking-[0.1em]">
                            SUPPORT 24/7
                          </h3>
                          <p className="text-red-400/80 font-mono text-sm leading-relaxed">
                            Nous sommes disponibles tous les jours la plus part du temps sauf le dimanche<br/>
                            <span className="text-red-400/60">Discord : arasaka.exe</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Garanties supplémentaires */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      
                      {/* Garantie de remboursement */}
                      <div className="bg-gradient-to-r from-green-900/20 via-green-800/10 to-green-900/20 
                                     border border-green-400/30 rounded-xl p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full border-2 border-green-400/50 flex items-center justify-center
                                         border-green-400/50 flex-shrink-0">
                            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold font-mono text-green-400 mb-2 tracking-[0.1em]">
                              Garantie de remboursement
                            </h4>
                            <p className="text-green-400/80 font-mono text-sm leading-relaxed">
                              Si non-livraison sous 24h
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Garantie refill */}
                      <div className="bg-gradient-to-r from-blue-900/20 via-blue-800/10 to-blue-900/20 
                                     border border-blue-400/30 rounded-xl p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full border-2 border-blue-400/50 flex items-center justify-center
                                         border-blue-400/50 flex-shrink-0">
                            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                              <circle cx="12" cy="16" r="1"/>
                              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold font-mono text-blue-400 mb-2 tracking-[0.1em]">
                              Garantie refill
                            </h4>
                            <p className="text-blue-400/80 font-mono text-sm leading-relaxed">
                              Si vous perdez des followers, vues ou likes contactez simplement le support
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Note importante */}
                    <div className="bg-gradient-to-r from-red-900/30 via-red-800/20 to-red-900/30 
                                   border border-red-400/40 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <svg className="w-6 h-6 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        <p className="text-red-400/90 font-mono text-sm">
                          D'autres sections seront bientôt rajoutées sur la page
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </section>
        )}

      </main>
    </div>
  );
};