import React from 'react';
import { Camera, Users, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Beautiful landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-yellow-900/60 to-red-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Découvrez Notre
          <span className="block bg-gradient-to-r from-yellow-300 via-red-400 to-green-400 bg-clip-text text-transparent">
            Héritage Culturel
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl lg:text-2xl mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          Explorez les trésors culturels, les sites historiques et la beauté naturelle qui font la richesse de notre pays. 
          Partagez vos expériences avec des voyageurs du monde entier.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <button
            onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Explorer Maintenant
          </button>
          <button
            onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-red-500 hover:from-yellow-600 hover:to-red-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Lire les Avis
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
          <div className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Camera className="h-8 w-8 text-yellow-400" />
            <div className="text-left">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm opacity-90">Sites Culturels</div>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Users className="h-8 w-8 text-green-400" />
            <div className="text-left">
              <div className="text-2xl font-bold">10K+</div>
              <div className="text-sm opacity-90">Visiteurs Satisfaits</div>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Star className="h-8 w-8 text-red-400" />
            <div className="text-left">
              <div className="text-2xl font-bold">4.8</div>
              <div className="text-sm opacity-90">Note Moyenne</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};