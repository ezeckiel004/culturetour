import React, { useState } from 'react';
import { X, Star, MapPin, Calendar, User, MessageCircle, Send } from 'lucide-react';
import { Destination, Comment } from '../types';

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
  onAddComment: (destinationId: string, comment: Omit<Comment, 'id' | 'date'>) => void;
}

const categoryLabels = {
  cultural: 'Culturel',
  natural: 'Naturel',
  historical: 'Historique',
  religious: 'Religieux'
};

export const DestinationModal: React.FC<DestinationModalProps> = ({ destination, onClose, onAddComment }) => {
  const [newComment, setNewComment] = useState({
    author: '',
    rating: 5,
    text: '',
    country: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.author && newComment.text && newComment.country) {
      onAddComment(destination.id, newComment);
      setNewComment({ author: '', rating: 5, text: '', country: '' });
    }
  };

  const renderStars = (rating: number, interactive: boolean = false, onChange?: (rating: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive && onChange ? () => onChange(star) : undefined}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose}></div>
        
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="relative h-80">
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover rounded-t-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white/30 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-3xl font-bold mb-2">{destination.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-1" />
                  <span>{destination.location}</span>
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                  {categoryLabels[destination.category]}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Rating and Description */}
            <div className="mb-6">
              <div className="flex items-center space-x-4 mb-4">
                {renderStars(destination.rating)}
                <span className="text-lg font-semibold">{destination.rating}/5</span>
                <span className="text-gray-500">({destination.comments.length} avis)</span>
              </div>
              <p className="text-gray-700 leading-relaxed">{destination.description}</p>
            </div>

            {/* Comments Section */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <MessageCircle className="h-6 w-6 mr-2 text-green-600" />
                Avis des Visiteurs
              </h3>

              {/* Existing Comments */}
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                {destination.comments.map((comment) => (
                  <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <User className="h-5 w-5 text-gray-400" />
                        <span className="font-semibold">{comment.author}</span>
                        <span className="text-sm text-gray-500">• {comment.country}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {renderStars(comment.rating)}
                        <div className="flex items-center text-gray-500 text-sm">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(comment.date).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{comment.text}</p>
                  </div>
                ))}
              </div>

              {/* Add Comment Form */}
              <div className="bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-4">
                <h4 className="font-semibold mb-4 text-gray-800">Laissez votre avis</h4>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Votre nom"
                      value={newComment.author}
                      onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Votre pays"
                      value={newComment.country}
                      onChange={(e) => setNewComment({ ...newComment, country: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                    {renderStars(newComment.rating, true, (rating) => setNewComment({ ...newComment, rating }))}
                  </div>

                  <textarea
                    placeholder="Partagez votre expérience..."
                    value={newComment.text}
                    onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  ></textarea>

                  <button
                    type="submit"
                    className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <Send className="h-4 w-4" />
                    <span>Publier l'avis</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};