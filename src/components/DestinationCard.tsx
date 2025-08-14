import React, { useState } from 'react';
import { MapPin, Star, MessageCircle } from 'lucide-react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
  onViewDetails: (destination: Destination) => void;
}

const categoryColors = {
  cultural: 'bg-green-100 text-green-800',
  natural: 'bg-yellow-100 text-yellow-800',
  historical: 'bg-red-100 text-red-800',
  religious: 'bg-blue-100 text-blue-800'
};

const categoryLabels = {
  cultural: 'Culturel',
  natural: 'Naturel',
  historical: 'Historique',
  religious: 'Religieux'
};

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onViewDetails }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-green-200 via-yellow-200 to-red-200 animate-pulse"></div>
        )}
        <img
          src={destination.image}
          alt={destination.name}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Category Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[destination.category]}`}>
          {categoryLabels[destination.category]}
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
          <span className="text-sm font-semibold">{destination.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
            {destination.name}
          </h3>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{destination.location}</span>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
          {destination.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center text-gray-500">
            <MessageCircle className="h-4 w-4 mr-1" />
            <span className="text-sm">{destination.comments.length} avis</span>
          </div>

          <button
            onClick={() => onViewDetails(destination)}
            className="px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-sm font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            Voir Détails
          </button>
        </div>
      </div>
    </div>
  );
};