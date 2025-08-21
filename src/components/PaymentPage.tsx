import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Shield, Clock, CheckCircle, Zap, Star, Lock } from 'lucide-react';
import { PayPalLogo } from './PayPalLogo';
import { USDTLogo, XRPLogo, SolanaLogo, DogecoinLogo } from './CryptoLogos';

interface PaymentPageProps {
  onBack: () => void;
  orderData: {
    service: string;
    platform: string;
    quantity: number;
    price: number;
  };
}

export const PaymentPage: React.FC<PaymentPageProps> = ({ onBack, orderData }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [showCryptoList, setShowCryptoList] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [accountInfo, setAccountInfo] = useState<string>('');
  const [accountError, setAccountError] = useState<string>('');

  const paymentMethods = [
    {
      id: 'paypal',
      name: 'PayPal',
      icon: <PayPalLogo className="w-5 h-5 sm:w-6 sm:h-6" />,
      description: 'Paiement sécurisé via PayPal',
      color: 'blue',
      popular: true
    }
  ];

  const cryptoMethods = [
    {
      id: 'usdt',
      name: 'USDT (TRC20)',
      icon: <USDTLogo className="w-5 h-5 sm:w-6 sm:h-6" />,
      description: 'Tether sur réseau TRON',
      color: 'green',
      popular: false
    },
    {
      id: 'xrp',
      name: 'XRP',
      icon: <XRPLogo className="w-5 h-5 sm:w-6 sm:h-6" />,
      description: 'Ripple Network',
      color: 'gray',
      popular: false
    },
    {
      id: 'sol',
      name: 'Solana',
      icon: <SolanaLogo className="w-5 h-5 sm:w-6 sm:h-6" />,
      description: 'Solana Network',
      color: 'purple',
      popular: true
    },
    {
      id: 'doge',
      name: 'Dogecoin',
      icon: <DogecoinLogo className="w-5 h-5 sm:w-6 sm:h-6" />,
      description: 'Dogecoin Network',
      color: 'yellow',
      popular: false
    }
  ];

  const handleCryptoSelect = (cryptoId: string) => {
    setSelectedCrypto(cryptoId);
    setSelectedPaymentMethod('crypto');
    setShowCryptoList(false);
  };

  const handlePayPalSelect = () => {
    setSelectedPaymentMethod('paypal');
    setSelectedCrypto('');
    setShowCryptoList(false);
  };

  const handleCryptoButtonClick = () => {
    if (selectedPaymentMethod === 'crypto') {
      setShowCryptoList(!showCryptoList);
    } else {
      setSelectedPaymentMethod('crypto');
      setShowCryptoList(true);
    }
  };

  const handlePayment = () => {
    if (!selectedPaymentMethod || !accountInfo.trim() || accountInfo.trim().length < 3) {
      if (!accountInfo.trim()) {
        setAccountError('Le pseudo/lien du compte est obligatoire');
      } else if (accountInfo.trim().length < 3) {
        setAccountError('Le pseudo/lien doit contenir au moins 3 caractères');
      }
      return;
    }
    
    setIsProcessing(true);
    
    // Simulation du processus de paiement
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // Retour automatique après 3 secondes
      setTimeout(() => {
        onBack();
      }, 3000);
    }, 2000);
  };

  const handleAccountInfoChange = (value: string) => {
    setAccountInfo(value);
    if (accountError && value.trim().length >= 3) {
      setAccountError('');
    }
  };

  const validateAccountInfo = () => {
    if (!accountInfo.trim()) {
      setAccountError('Le pseudo/lien du compte est obligatoire');
      return false;
    }
    if (accountInfo.trim().length < 3) {
      setAccountError('Le pseudo/lien doit contenir au moins 3 caractères');
      return false;
    }
    setAccountError('');
    return true;
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden p-4">
        {/* Fond Matrix animé */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-green-400/30 font-mono text-xs sm:text-sm animate-matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                textShadow: '0 0 10px #22C55E'
              }}
            >
              {['0', '1', 'X', '#', '█', '▓', 'SUCCESS', 'PAID'][Math.floor(Math.random() * 8)]}
            </div>
          ))}
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative z-10 text-center max-w-2xl mx-auto px-4 w-full">
          {/* Icône de succès avec effet Matrix */}
          <div className="relative mb-6 sm:mb-8">
            <div className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl animate-pulse" />
            <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-green-400 mx-auto relative z-10 animate-float-gentle" 
                        style={{ 
                          filter: 'drop-shadow(0 0 30px rgba(34, 197, 94, 0.8))',
                          textShadow: '0 0 20px #22C55E'
                        }} />
          </div>
          
          {/* Titre avec effet Matrix */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-mono text-green-400 mb-4 sm:mb-6 tracking-[0.1em] animate-matrix-text-flicker"
              style={{ 
                textShadow: '0 0 30px #22C55E, 0 0 60px #22C55E, 0 0 90px #22C55E',
                fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
              }}>
            PAIEMENT CONFIRMÉ
          </h1>
          
          {/* Sous-titre */}
          <p className="text-green-400/80 font-mono text-sm sm:text-lg md:text-xl mb-6 sm:mb-8 tracking-[0.1em]">
            Votre commande est en cours de traitement...
          </p>
          
          {/* Carte de résumé avec design Matrix */}
          <div className="bg-black/80 backdrop-blur-sm border border-green-400/50 rounded-lg p-4 sm:p-6 md:p-8 
                          shadow-[0_0_50px_rgba(34,197,94,0.3)] hover:shadow-[0_0_80px_rgba(34,197,94,0.4)]
                          transition-all duration-500 animate-float-gentle-delayed">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center py-2 sm:py-3 border-b border-green-400/30">
                <span className="text-green-400/80 font-mono font-bold text-sm sm:text-base">Service:</span>
                <span className="text-white font-mono font-bold text-sm sm:text-base text-right">{orderData.service}</span>
              </div>
              <div className="flex justify-between items-center py-2 sm:py-3 border-b border-green-400/30">
                <span className="text-green-400/80 font-mono font-bold text-sm sm:text-base">Plateforme:</span>
                <span className="text-white font-mono font-bold text-sm sm:text-base text-right">{orderData.platform}</span>
              </div>
              <div className="flex justify-between items-center py-2 sm:py-3 border-b border-green-400/30">
                <span className="text-green-400/80 font-mono font-bold text-sm sm:text-base">Quantité:</span>
                <span className="text-white font-mono font-bold text-sm sm:text-base text-right">{orderData.quantity.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3 sm:py-4 bg-green-400/10 rounded-lg px-3 sm:px-4 mt-3 sm:mt-4">
                <span className="text-green-400 font-mono font-bold text-lg sm:text-xl">TOTAL PAYÉ:</span>
                <span className="text-green-400 font-mono font-bold text-xl sm:text-2xl"
                      style={{ textShadow: '0 0 15px #22C55E' }}>
                  {orderData.price.toFixed(2)}€
                </span>
              </div>
            </div>
          </div>
          
          {/* Message de redirection */}
          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-3">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <p className="text-green-400/60 font-mono text-sm sm:text-lg tracking-[0.2em]">
              REDIRECTION AUTOMATIQUE...
            </p>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Fond Matrix animé */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute text-cyan-400/20 font-mono text-xs sm:text-sm animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
              textShadow: '0 0 8px #00FFFF'
            }}
          >
            {['0', '1', 'X', '#', 'PAY', 'BUY', '█', '▓'][Math.floor(Math.random() * 8)]}
          </div>
        ))}
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-black/90" />

      {/* Contenu scrollable avec scroll personnalisé */}
      <div className="relative z-10 h-screen overflow-y-auto scrollbar-thin scrollbar-track-black/50 scrollbar-thumb-cyan-400/60 hover:scrollbar-thumb-cyan-400/80 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
        <div className="container mx-auto px-4 py-4 sm:py-6 lg:py-8">
          {/* Header avec bouton retour */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-12">
            <button
              onClick={onBack}
              className="group flex items-center gap-2 sm:gap-3 text-cyan-400 hover:text-white 
                       transition-all duration-300 font-mono font-bold text-sm sm:text-base
                       bg-black/60 backdrop-blur-sm border border-cyan-400/40 
                       rounded-lg px-4 sm:px-6 py-2 sm:py-3 hover:border-cyan-400/80 hover:scale-105
                       shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
              style={{ textShadow: '0 0 10px #00FFFF' }}
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:transform group-hover:-translate-x-1 transition-transform duration-300" />
              RETOUR
            </button>

            {/* Indicateur de sécurité */}
            <div className="bg-black/30 backdrop-blur-sm rounded px-2 py-1 border border-pink-400/30
                            text-pink-300 text-xs font-mono tracking-wider font-bold
                            hover:text-pink-100 hover:border-pink-400/60 transition-all duration-300"
                 style={{
                   textShadow: '0 0 8px #FF1493, 0 0 16px #FF1493'
                 }}>
              matrix services v0.8
            </div>
          </div>

          {/* Titre principal avec effet Matrix */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-mono text-red-400 mb-4 sm:mb-6 tracking-[0.15em]"
                style={{ 
                  textShadow: '0 0 15px #FF0041',
                  fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
                }}>
              PAIEMENT
            </h1>
            <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4">
              <div className="w-8 sm:w-16 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              <Zap className="w-4 h-4 sm:w-6 sm:h-6 text-cyan-400" style={{ filter: 'drop-shadow(0 0 10px #00FFFF)' }} />
              <div className="w-8 sm:w-16 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>
            <p className="text-cyan-400/60 font-mono text-sm sm:text-lg tracking-[0.2em]">
              FINALISATION DE VOTRE COMMANDE
            </p>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
              {/* Résumé de la commande */}
              <div className="bg-black/80 backdrop-blur-sm border border-cyan-400/40 rounded-lg p-4 sm:p-6 lg:p-8
                              shadow-[0_0_50px_rgba(0,255,255,0.3)] hover:shadow-[0_0_80px_rgba(0,255,255,0.4)]
                              transition-all duration-500 animate-float-gentle order-1">
                <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                  <div className="p-1.5 sm:p-2 bg-cyan-400/20 rounded-lg">
                    <CreditCard className="w-4 h-4 sm:w-6 sm:h-6 text-cyan-400" />
                  </div>
                  <h2 className="text-lg sm:text-2xl font-bold font-mono text-cyan-400 tracking-[0.1em]"
                      style={{ 
                        textShadow: '0 0 15px #00FFFF',
                        fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
                      }}>
                    RÉSUMÉ COMMANDE
                  </h2>
                </div>
                
                <div className="space-y-4 sm:space-y-6">
                  {/* Champ compte obligatoire */}
                  <div className="bg-black/40 rounded-lg p-4 sm:p-6 border border-cyan-400/20">
                    <div className="mb-4">
                      <label className="block text-cyan-400 font-mono font-bold text-sm sm:text-base mb-2 tracking-[0.1em]">
                        COMPTE {orderData.platform.toUpperCase()} *
                      </label>
                      <p className="text-cyan-400/60 font-mono text-xs sm:text-sm mb-3">
                        Pseudo ou lien de votre compte {orderData.platform} pour recevoir les {orderData.service.toLowerCase()}
                      </p>
                      <input
                        type="text"
                        value={accountInfo}
                        onChange={(e) => handleAccountInfoChange(e.target.value)}
                        onBlur={validateAccountInfo}
                        placeholder={`@votre_pseudo ou lien ${orderData.platform}`}
                        className={`w-full px-4 py-3 bg-black/60 backdrop-blur-sm border rounded-lg
                                  font-mono text-white placeholder-cyan-400/40
                                  transition-all duration-300 focus:outline-none
                                  border-cyan-400/40 focus:border-cyan-400/80 focus:shadow-[0_0_20px_rgba(0,255,255,0.3)]`}
                        style={{
                          textShadow: '0 0 10px #00FFFF'
                        }}
                      />
                      
                      {/* Message d'avertissement permanent */}
                      <div className="mt-4 flex items-center gap-2">
                        <div className="w-1 h-1 bg-red-400 rounded-full animate-pulse" />
                        <p className="text-red-400 font-mono text-xs sm:text-sm font-bold animate-pulse"
                           style={{ textShadow: '0 0 10px #FF0041' }}>
                          Vérifiez bien que vous avez entré le bon pseudo / lien, nous ne sommes pas responsables en cas d'erreur
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/40 rounded-lg p-4 sm:p-6 border border-cyan-400/20">
                    <div className="flex justify-between items-center py-2 sm:py-3 border-b border-cyan-400/20">
                      <span className="text-cyan-400/80 font-mono font-bold text-sm sm:text-base">Service:</span>
                      <span className="text-white font-mono font-bold text-sm sm:text-base text-right">{orderData.service}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 sm:py-3 border-b border-cyan-400/20">
                      <span className="text-cyan-400/80 font-mono font-bold text-sm sm:text-base">Plateforme:</span>
                      <span className="text-white font-mono font-bold text-sm sm:text-base text-right">{orderData.platform}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 sm:py-3 border-b border-cyan-400/20">
                      <span className="text-cyan-400/80 font-mono font-bold text-sm sm:text-base">Quantité:</span>
                      <span className="text-white font-mono font-bold text-sm sm:text-base text-right">{orderData.quantity.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 sm:py-4 bg-cyan-400/10 rounded-lg px-3 sm:px-4 mt-3 sm:mt-4">
                      <span className="text-cyan-400 font-mono font-bold text-lg sm:text-xl">TOTAL:</span>
                      <span className="text-cyan-400 font-mono font-bold text-xl sm:text-2xl"
                            style={{ textShadow: '0 0 15px #00FFFF' }}>
                        {orderData.price.toFixed(2)}€
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Méthodes de paiement */}
              <div className="bg-black/80 backdrop-blur-sm border border-cyan-400/40 rounded-lg p-4 sm:p-6 lg:p-8
                              shadow-[0_0_50px_rgba(0,255,255,0.3)] hover:shadow-[0_0_80px_rgba(0,255,255,0.4)]
                              transition-all duration-500 animate-float-gentle-delayed order-2">
                <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                  <div className="p-1.5 sm:p-2 bg-cyan-400/20 rounded-lg">
                    <CreditCard className="w-4 h-4 sm:w-6 sm:h-6 text-cyan-400" />
                  </div>
                  <h2 className="text-lg sm:text-2xl font-bold font-mono text-cyan-400 tracking-[0.1em]"
                      style={{ 
                        textShadow: '0 0 15px #00FFFF',
                        fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
                      }}>
                    <span className="text-pink-400" style={{ textShadow: '0 0 20px #FF1493, 0 0 40px #FF1493' }}>
                      MÉTHODE DE PAIEMENT
                    </span>
                  </h2>
                </div>
                
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={handlePayPalSelect}
                      className={`w-full p-4 sm:p-6 rounded-lg border transition-all duration-300 text-left relative overflow-hidden group
                                ${selectedPaymentMethod === 'paypal'
                                  ? 'border-cyan-400/80 bg-cyan-400/10 shadow-[0_0_30px_rgba(0,255,255,0.3)]'
                                  : 'border-cyan-400/30 bg-black/40 hover:border-cyan-400/60 hover:bg-cyan-400/5 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]'
                                }`}
                    >
                      {/* Effet de hover */}
                      <div className={`absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-cyan-400/10 to-cyan-400/5 
                                     opacity-0 group-hover:opacity-100 transition-all duration-300`} />
                      
                      <div className="flex items-center gap-3 sm:gap-4 relative z-10">
                        <div className={`p-2 sm:p-3 rounded-lg flex-shrink-0 ${
                          method.color === 'blue' ? 'bg-blue-500/20 border border-blue-500/40' :
                          method.color === 'green' ? 'bg-green-500/20 border border-green-500/40' :
                          method.color === 'purple' ? 'bg-purple-500/20 border border-purple-500/40' :
                          method.color === 'yellow' ? 'bg-yellow-500/20 border border-yellow-500/40' :
                          'bg-gray-500/20 border border-gray-500/40'
                        }`}>
                          {method.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-mono font-bold text-white text-sm sm:text-lg">{method.name}</div>
                          <div className="font-mono text-xs sm:text-sm text-cyan-400/60">{method.description}</div>
                        </div>
                        <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center flex-shrink-0 ${
                          selectedPaymentMethod === 'paypal'
                            ? 'border-cyan-400 bg-cyan-400/20'
                            : 'border-cyan-400/40'
                        }`}>
                          {selectedPaymentMethod === 'paypal' && (
                            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-cyan-400" 
                                 style={{ boxShadow: '0 0 10px #00FFFF' }} />
                          )}
                        </div>
                      </div>
                    </button>
                  ))}

                  {/* Bouton Cryptos */}
                  <button
                    onClick={handleCryptoButtonClick}
                    className={`w-full p-4 sm:p-6 rounded-lg border transition-all duration-300 text-left relative overflow-hidden group
                              ${selectedPaymentMethod === 'crypto'
                                ? 'border-cyan-400/80 bg-cyan-400/10 shadow-[0_0_30px_rgba(0,255,255,0.3)]'
                                : 'border-cyan-400/30 bg-black/40 hover:border-cyan-400/60 hover:bg-cyan-400/5 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]'
                              }`}
                  >
                    {/* Effet de hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-cyan-400/10 to-cyan-400/5 
                                   opacity-0 group-hover:opacity-100 transition-all duration-300`} />
                    
                    <div className="flex items-center gap-3 sm:gap-4 relative z-10">
                      <div className="p-2 sm:p-3 rounded-lg flex-shrink-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/40">
                        {/* Logo crypto générique */}
                        <div className="w-5 h-5 sm:w-6 sm:h-6 relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full" />
                          <div className="absolute inset-1 bg-black rounded-full flex items-center justify-center">
                            <span className="text-purple-400 font-bold text-xs">₿</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-mono font-bold text-white text-sm sm:text-lg">
                          {selectedCrypto ? cryptoMethods.find(c => c.id === selectedCrypto)?.name : 'Cryptomonnaies'}
                        </div>
                        <div className="font-mono text-xs sm:text-sm text-cyan-400/60">
                          {selectedCrypto ? cryptoMethods.find(c => c.id === selectedCrypto)?.description : 'Bitcoin, Ethereum, USDT et plus'}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center flex-shrink-0 ${
                          selectedPaymentMethod === 'crypto'
                            ? 'border-cyan-400 bg-cyan-400/20'
                            : 'border-cyan-400/40'
                        }`}>
                          {selectedPaymentMethod === 'crypto' && (
                            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-cyan-400" 
                                 style={{ boxShadow: '0 0 10px #00FFFF' }} />
                          )}
                        </div>
                        <div className={`transform transition-transform duration-300 ${showCryptoList ? 'rotate-180' : ''}`}>
                          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Liste des cryptos scrollable */}
                  {showCryptoList && (
                    <div className="bg-black/60 backdrop-blur-sm border border-cyan-400/30 rounded-lg overflow-hidden
                                    shadow-[0_0_30px_rgba(0,255,255,0.2)] animate-float-gentle">
                      <div className="p-3 sm:p-4 border-b border-cyan-400/20">
                        <h3 className="font-mono font-bold text-cyan-400 text-sm sm:text-base tracking-[0.1em]">
                          CHOISIR UNE CRYPTOMONNAIE
                        </h3>
                      </div>
                      <div className="max-h-64 overflow-y-auto scrollbar-thin scrollbar-track-black/50 scrollbar-thumb-cyan-400/60 hover:scrollbar-thumb-cyan-400/80 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
                        {cryptoMethods.map((crypto, index) => (
                          <button
                            key={crypto.id}
                            onClick={() => handleCryptoSelect(crypto.id)}
                            className={`w-full p-3 sm:p-4 border-b border-cyan-400/10 last:border-b-0 
                                      transition-all duration-300 text-left relative overflow-hidden group
                                      ${selectedCrypto === crypto.id
                                        ? 'bg-cyan-400/10 border-l-4 border-l-cyan-400'
                                        : 'hover:bg-cyan-400/5 hover:border-l-4 hover:border-l-cyan-400/50'
                                      }`}
                            style={{ animationDelay: `${index * 0.05}s` }}
                          >
                            {/* Effet de hover */}
                            <div className={`absolute inset-0 bg-gradient-to-r from-cyan-400/3 via-cyan-400/5 to-cyan-400/3 
                                           opacity-0 group-hover:opacity-100 transition-all duration-300`} />
                            
                            <div className="flex items-center gap-3 sm:gap-4 relative z-10">
                              <div className={`p-2 rounded-lg flex-shrink-0 ${
                                crypto.color === 'blue' ? 'bg-blue-500/20 border border-blue-500/40' :
                                crypto.color === 'green' ? 'bg-green-500/20 border border-green-500/40' :
                                crypto.color === 'purple' ? 'bg-purple-500/20 border border-purple-500/40' :
                                crypto.color === 'yellow' ? 'bg-yellow-500/20 border border-yellow-500/40' :
                                'bg-gray-500/20 border border-gray-500/40'
                              }`}>
                                {crypto.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-mono font-bold text-white text-sm sm:text-base">{crypto.name}</div>
                                <div className="font-mono text-xs sm:text-sm text-cyan-400/60">{crypto.description}</div>
                              </div>
                              {selectedCrypto === crypto.id && (
                                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-cyan-400 flex items-center justify-center flex-shrink-0"
                                     style={{ boxShadow: '0 0 10px #00FFFF' }}>
                                  <svg className="w-2 h-2 sm:w-3 sm:h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bouton de paiement */}
                <button
                  onClick={handlePayment}
                  disabled={!selectedPaymentMethod || (selectedPaymentMethod === 'crypto' && !selectedCrypto) || !accountInfo.trim() || accountInfo.trim().length < 3 || isProcessing}
                  className={`w-full py-4 sm:py-6 px-6 sm:px-8 rounded-lg font-mono font-bold text-lg sm:text-xl tracking-[0.1em]
                            transition-all duration-300 transform relative overflow-hidden group
                            ${selectedPaymentMethod && !(selectedPaymentMethod === 'crypto' && !selectedCrypto) && accountInfo.trim().length >= 3 && !isProcessing
                              ? 'bg-gradient-to-r from-cyan-400/20 to-cyan-400/30 border-2 border-cyan-400 text-cyan-400 hover:from-cyan-400/30 hover:to-cyan-400/40 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]'
                              : 'bg-gray-600/20 border-2 border-gray-600/40 text-gray-400 cursor-not-allowed'
                            }`}
                  style={selectedPaymentMethod && !(selectedPaymentMethod === 'crypto' && !selectedCrypto) && accountInfo.trim().length >= 3 && !isProcessing ? { 
                    textShadow: '0 0 15px #00FFFF',
                    boxShadow: '0 0 30px rgba(0,255,255,0.3)'
                  } : {}}
                >
                  {/* Effet de brillance au hover */}
                  {selectedPaymentMethod && !(selectedPaymentMethod === 'crypto' && !selectedCrypto) && accountInfo.trim().length >= 3 && !isProcessing && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                                   -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  )}
                  
                  <div className="relative z-10">
                    {isProcessing ? (
                      <div className="flex items-center justify-center gap-3 sm:gap-4">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                        <span className="text-sm sm:text-xl">TRAITEMENT EN COURS...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-3 sm:gap-4">
                        <CreditCard className="w-5 h-5 sm:w-7 sm:h-7" />
                        <span className="text-sm sm:text-xl">CONFIRMER LE PAIEMENT</span>
                      </div>
                    )}
                  </div>
                </button>

                {/* Message d'erreur avec animation sous le bouton */}
                {accountError && (
                  <div className="mt-3 sm:mt-4 text-center">
                    <div className="inline-flex items-center gap-2 bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full" />
                      <p className="text-red-400 font-mono text-xs sm:text-sm font-bold"
                         style={{ textShadow: '0 0 10px #FF0041' }}>
                        {accountError}
                      </p>
                    </div>
                  </div>
                )}
                
                {/* Messages d'aide conditionnels */}
                {(!selectedPaymentMethod || (selectedPaymentMethod === 'crypto' && !selectedCrypto) || (!accountInfo.trim() && !accountError) || (accountInfo.trim().length >= 3 && accountInfo.trim().length > 0 && !accountError)) && !accountError && (
                  <p className="text-center text-cyan-400/60 font-mono text-xs sm:text-sm mt-3 sm:mt-4">
                    {!accountInfo.trim()
                      ? 'Veuillez renseigner votre compte pour recevoir la commande'
                      : !selectedPaymentMethod 
                      ? 'Veuillez sélectionner une méthode de paiement'
                      : (selectedPaymentMethod === 'crypto' && !selectedCrypto)
                      ? 'Veuillez choisir une cryptomonnaie'
                      : ''
                    }
                  </p>
                )}

                {/* Garanties avec design amélioré */}
                <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
                  <h3 className="text-cyan-400 font-mono font-bold text-base sm:text-lg mb-3 sm:mb-4 tracking-[0.1em]">
                    GARANTIES INCLUSES
                  </h3>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-3 sm:gap-4 bg-black/40 rounded-lg p-3 sm:p-4 border border-cyan-400/20">
                      <div className="p-1.5 sm:p-2 bg-green-400/20 rounded-lg flex-shrink-0">
                        <Shield className="w-3 h-3 sm:w-5 sm:h-5 text-green-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-white text-sm sm:text-base block">Paiement 100% sécurisé</span>
                        <p className="text-cyan-400/60 font-mono text-xs sm:text-sm">Chiffrement SSL & protection anti-fraude</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 bg-black/40 rounded-lg p-3 sm:p-4 border border-cyan-400/20">
                      <div className="p-1.5 sm:p-2 bg-blue-400/20 rounded-lg flex-shrink-0">
                        <Clock className="w-3 h-3 sm:w-5 sm:h-5 text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-white text-sm sm:text-base block">Livraison sous 24h</span>
                        <p className="text-cyan-400/60 font-mono text-xs sm:text-sm">Traitement automatique et rapide</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 bg-black/40 rounded-lg p-3 sm:p-4 border border-cyan-400/20">
                      <div className="p-1.5 sm:p-2 bg-yellow-400/20 rounded-lg flex-shrink-0">
                        <Star className="w-3 h-3 sm:w-5 sm:h-5 text-yellow-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-white text-sm sm:text-base block">Qualité premium garantie</span>
                        <p className="text-cyan-400/60 font-mono text-xs sm:text-sm">Comptes réels et engagement authentique</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll personnalisé Matrix pour les navigateurs qui ne supportent pas scrollbar-* */}
      <style jsx>{`
        /* Webkit browsers (Chrome, Safari, Edge) */
        .relative.z-10::-webkit-scrollbar {
          width: 8px;
        }
        
        .relative.z-10::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.5);
          border-radius: 10px;
        }
        
        .relative.z-10::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 255, 0.6);
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
        }
        
        .relative.z-10::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 255, 0.8);
          box-shadow: 0 0 15px rgba(0, 255, 255, 0.8);
        }
        
        /* Firefox */
        .relative.z-10 {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 255, 255, 0.6) rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </div>
  );
};