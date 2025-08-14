import { Destination } from '../types';

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Temple Ancestral',
    description: 'Un magnifique temple ancestral qui témoigne de la richesse spirituelle et architecturale de notre patrimoine. Ce lieu sacré offre une expérience unique de méditation et de connexion avec l\'histoire.',
    image: 'https://images.pexels.com/photos/1533720/pexels-photo-1533720.jpeg?auto=compress&cs=tinysrgb&w=800',
    location: 'Centre Ville',
    category: 'cultural',
    rating: 4.8,
    comments: [
      {
        id: '1',
        author: 'Marie Dubois',
        rating: 5,
        text: 'Absolument magnifique! L\'architecture est époustouflante et l\'atmosphère très spirituelle.',
        date: '2024-01-15',
        country: 'France'
      },
      {
        id: '2',
        author: 'John Smith',
        rating: 4,
        text: 'Beautiful temple with rich history. The guided tour was very informative.',
        date: '2024-01-10',
        country: 'USA'
      }
    ]
  },
  {
    id: '2',
    name: 'Marché Traditionnel',
    description: 'Plongez dans l\'authenticité de notre culture locale à travers ce marché traditionnel coloré. Découvrez l\'artisanat local, les épices parfumées et l\'hospitalité chaleureuse de notre peuple.',
    image: 'https://images.pexels.com/photos/1843421/pexels-photo-1843421.jpeg?auto=compress&cs=tinysrgb&w=800',
    location: 'Quartier Historique',
    category: 'cultural',
    rating: 4.6,
    comments: [
      {
        id: '3',
        author: 'Ahmed Hassan',
        rating: 5,
        text: 'Une expérience authentique! Les couleurs, les odeurs, l\'ambiance... tout est parfait.',
        date: '2024-01-20',
        country: 'Maroc'
      }
    ]
  },
  {
    id: '3',
    name: 'Cascade des Ancêtres',
    description: 'Une cascade majestueuse entourée d\'une végétation luxuriante. Ce site naturel sacré est parfait pour la randonnée et offre des vues spectaculaires ainsi qu\'une expérience rafraîchissante.',
    image: 'https://images.pexels.com/photos/547115/pexels-photo-547115.jpeg?auto=compress&cs=tinysrgb&w=800',
    location: 'Montagne Sacrée',
    category: 'natural',
    rating: 4.9,
    comments: [
      {
        id: '4',
        author: 'Lisa Anderson',
        rating: 5,
        text: 'Breathtaking waterfall! The hike was worth every step. Nature at its finest.',
        date: '2024-01-25',
        country: 'Canada'
      }
    ]
  },
  {
    id: '4',
    name: 'Musée du Patrimoine',
    description: 'Explorez des siècles d\'histoire et de culture à travers une collection exceptionnelle d\'artefacts, d\'œuvres d\'art et de témoignages qui racontent l\'histoire fascinante de notre nation.',
    image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800',
    location: 'Centre Culturel',
    category: 'historical',
    rating: 4.7,
    comments: [
      {
        id: '5',
        author: 'Carlos Rodriguez',
        rating: 4,
        text: 'Muy interesante! La colección es impresionante y el personal muy conocedor.',
        date: '2024-01-18',
        country: 'Espagne'
      }
    ]
  },
  {
    id: '5',
    name: 'Village Artisanal',
    description: 'Découvrez l\'art traditionnel dans ce village d\'artisans où les techniques ancestrales se transmettent de génération en génération. Observez les maîtres à l\'œuvre et repartez avec des créations uniques.',
    image: 'https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg?auto=compress&cs=tinysrgb&w=800',
    location: 'Région Nord',
    category: 'cultural',
    rating: 4.5,
    comments: [
      {
        id: '6',
        author: 'Yuki Tanaka',
        rating: 5,
        text: 'Wonderful craftsmanship! I bought beautiful handmade pottery. The artisans are so skilled.',
        date: '2024-01-22',
        country: 'Japon'
      }
    ]
  },
  {
    id: '6',
    name: 'Sanctuaire de la Paix',
    description: 'Un lieu de recueillement et de sérénité au cœur de la nature. Ce sanctuaire offre un espace de méditation et de connexion spirituelle, entouré de jardins paisibles et de sources naturelles.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    location: 'Vallée Sacrée',
    category: 'religious',
    rating: 4.8,
    comments: [
      {
        id: '7',
        author: 'Emma Thompson',
        rating: 5,
        text: 'So peaceful and serene. Perfect place for reflection and spiritual connection.',
        date: '2024-01-28',
        country: 'UK'
      }
    ]
  }
];