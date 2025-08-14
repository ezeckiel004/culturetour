import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DestinationCard } from './components/DestinationCard';
import { DestinationModal } from './components/DestinationModal';
import { FilterBar } from './components/FilterBar';
import { Footer } from './components/Footer';
import { destinations as initialDestinations } from './data/destinations';
import { Destination, Comment } from './types';

function App() {
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesCategory = selectedCategory === 'all' || destination.category === selectedCategory;
      const matchesSearch = destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           destination.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           destination.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [destinations, selectedCategory, searchQuery]);

  const handleAddComment = (destinationId: string, comment: Omit<Comment, 'id' | 'date'>) => {
    const newComment: Comment = {
      ...comment,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };

    setDestinations(prev => prev.map(dest => {
      if (dest.id === destinationId) {
        const updatedComments = [...dest.comments, newComment];
        const newRating = updatedComments.reduce((sum, c) => sum + c.rating, 0) / updatedComments.length;
        return {
          ...dest,
          comments: updatedComments,
          rating: Math.round(newRating * 10) / 10
        };
      }
      return dest;
    }));

    // Update selected destination if it's the same one
    if (selectedDestination && selectedDestination.id === destinationId) {
      const updatedDestination = destinations.find(d => d.id === destinationId);
      if (updatedDestination) {
        const updatedComments = [...updatedDestination.comments, newComment];
        const newRating = updatedComments.reduce((sum, c) => sum + c.rating, 0) / updatedComments.length;
        setSelectedDestination({
          ...updatedDestination,
          comments: updatedComments,
          rating: Math.round(newRating * 10) / 10
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={setSearchQuery} />
      <Hero />
      
      {/* Destinations Section */}
      <section id="destinations" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Explorez Nos 
              <span className="bg-gradient-to-r from-green-600 via-yellow-500 to-red-500 bg-clip-text text-transparent"> Destinations</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez des lieux extraordinaires qui racontent l'histoire et la culture de notre pays. 
              Chaque destination offre une expérience unique et mémorable.
            </p>
          </div>

          <FilterBar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              {filteredDestinations.length} destination{filteredDestinations.length > 1 ? 's' : ''} trouvée{filteredDestinations.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Destinations Grid */}
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}>
            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onViewDetails={setSelectedDestination}
              />
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Aucune destination trouvée pour votre recherche.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* Destination Modal */}
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onAddComment={handleAddComment}
        />
      )}
    </div>
  );
}

export default App;