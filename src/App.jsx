import { useState, useMemo, useEffect } from 'react'
import './App.css'

// TMDB API Configuration
const TMDB_API_KEY = 'YOUR_TMDB_API_KEY_HERE'; // Replace with your API key from https://www.themoviedb.org/settings/api
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Fallback movie data (in case API fails)
const fallbackMoviesData = [
  {
    id: 1,
    title: 'Midnight Echoes',
    poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop',
    genre: ['thriller'],
    language: 'English',
    rating: 8.5,
    tags: ['mystery', 'suspense'],
    platforms: ['netflix'],
    reviews: [{ user: 'Alice', rating: 8, comment: 'Great mystery plot!' }]
  },
  {
    id: 2,
    title: 'Laughter Lane',
    poster: 'https://images.unsplash.com/photo-1474995617642-1f64e464e3fe?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'English',
    rating: 7.2,
    tags: ['humor', 'fun'],
    platforms: ['amazon'],
    reviews: [{ user: 'Bob', rating: 7, comment: 'Hilarious and fun!' }]
  },
  {
    id: 3,
    title: 'Shadows of Fear',
    poster: 'https://images.unsplash.com/photo-1489599810694-b5088d18b73e?w=300&h=450&fit=crop',
    genre: ['horror'],
    language: 'English',
    rating: 7.8,
    tags: ['scary', 'dark'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Carol', rating: 8, comment: 'Truly spooky!' }]
  },
  {
    id: 4,
    title: 'Heart of Action',
    poster: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'English',
    rating: 8.1,
    tags: ['adventure', 'thrilling'],
    platforms: ['amazon'],
    reviews: [{ user: 'David', rating: 8, comment: 'Non-stop action!' }]
  },
  {
    id: 5,
    title: 'Silent Comedy',
    poster: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'Spanish',
    rating: 7.4,
    tags: ['witty', 'charming'],
    platforms: ['netflix'],
    reviews: [{ user: 'Eve', rating: 7, comment: 'Witty and charming!' }]
  },
  {
    id: 6,
    title: 'Urban Thrills',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9e3fb523?w=300&h=450&fit=crop',
    genre: ['thriller'],
    language: 'French',
    rating: 8.3,
    tags: ['intense', 'gripping'],
    platforms: ['amazon'],
    reviews: [{ user: 'Frank', rating: 8, comment: 'Edge of your seat!' }]
  },
  {
    id: 7,
    title: 'Horror Night',
    poster: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=300&h=450&fit=crop',
    genre: ['horror'],
    language: 'English',
    rating: 7.9,
    tags: ['creepy', 'eerie'],
    platforms: ['netflix'],
    reviews: [{ user: 'Grace', rating: 8, comment: 'Eerie atmosphere!' }]
  },
  {
    id: 8,
    title: 'Action Heroes',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'English',
    rating: 8.0,
    tags: ['explosive', 'epic'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Henry', rating: 8, comment: 'Epic action scenes!' }]
  },
  {
    id: 9,
    title: 'Smile Makers',
    poster: 'https://images.unsplash.com/photo-1520138696694-f73c9a14e28e?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'Italian',
    rating: 7.1,
    tags: ['light', 'entertaining'],
    platforms: ['amazon'],
    reviews: [{ user: 'Iris', rating: 7, comment: 'Light and entertaining!' }]
  },
  {
    id: 10,
    title: 'Mystery Manor',
    poster: 'https://images.unsplash.com/photo-1429087969512-3d74cb338405?w=300&h=450&fit=crop',
    genre: ['thriller'],
    language: 'English',
    rating: 8.2,
    tags: ['puzzling', 'tense'],
    platforms: ['netflix'],
    reviews: [{ user: 'Jack', rating: 8, comment: 'Great mystery!' }]
  },
  {
    id: 11,
    title: 'Darkest Hour',
    poster: 'https://images.unsplash.com/photo-1449814908441-8829872d2607?w=300&h=450&fit=crop',
    genre: ['horror'],
    language: 'English',
    rating: 8.4,
    tags: ['terrifying', 'haunting'],
    platforms: ['amazon'],
    reviews: [{ user: 'Karen', rating: 8, comment: 'Terrifying horror!' }]
  },
  {
    id: 12,
    title: 'Battle Zone',
    poster: 'https://images.unsplash.com/photo-1488900122217-92e50e8760fa?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'English',
    rating: 7.7,
    tags: ['intense', 'powerful'],
    platforms: ['netflix'],
    reviews: [{ user: 'John Doe', rating: 8, comment: 'Amazing action sequences!' }]
  },
  {
    id: 13,
    title: 'Kannada Dreams',
    poster: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'Kannada',
    rating: 8.4,
    tags: ['heartwarming', 'emotional'],
    platforms: ['amazon'],
    reviews: [{ user: 'Priya', rating: 9, comment: 'Beautiful Kannada cinema!' }]
  },
  {
    id: 14,
    title: 'Horanadu',
    poster: 'https://images.unsplash.com/photo-1533109752211-118fcf4e3312?w=300&h=450&fit=crop',
    genre: ['thriller'],
    language: 'Kannada',
    rating: 8.6,
    tags: ['suspenseful', 'gripping'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Rajesh', rating: 8, comment: 'Brilliant Kannada thriller!' }]
  },
  {
    id: 15,
    title: 'Chandramukhi Nights',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9e3fb523?w=300&h=450&fit=crop',
    genre: ['horror'],
    language: 'Kannada',
    rating: 7.9,
    tags: ['supernatural', 'chilling'],
    platforms: ['amazon'],
    reviews: [{ user: 'Deepika', rating: 7, comment: 'Spooky and entertaining!' }]
  },
  {
    id: 16,
    title: 'Victory Lane',
    poster: 'https://images.unsplash.com/photo-1533109752211-118fcf4e3312?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 8.2,
    tags: ['inspiring', 'intense'],
    platforms: ['netflix'],
    reviews: [{ user: 'Arun', rating: 8, comment: 'Spectacular Kannada action!' }]
  },
  {
    id: 17,
    title: 'Kanoora',
    poster: 'https://images.unsplash.com/photo-1479064466936-d6cbef816fcd?w=300&h=450&fit=crop',
    genre: ['thriller'],
    language: 'Kannada',
    rating: 8.5,
    tags: ['suspenseful', 'twisty'],
    platforms: ['netflix'],
    reviews: [{ user: 'Sandhya', rating: 9, comment: 'Outstanding Kannada thriller!' }]
  },
  {
    id: 18,
    title: 'Badavara Bandhu',
    poster: 'https://images.unsplash.com/photo-1489599810694-b5088d18b73e?w=300&h=450&fit=crop',
    genre: ['drama'],
    language: 'Kannada',
    rating: 8.7,
    tags: ['emotional', 'touching'],
    platforms: ['amazon'],
    reviews: [{ user: 'Ramesh', rating: 9, comment: 'Deeply moving Kannada drama!' }]
  },
  {
    id: 19,
    title: 'Padmavati Express',
    poster: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'Kannada',
    rating: 7.6,
    tags: ['entertaining', 'lighthearted'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Asha', rating: 8, comment: 'Hilarious Kannada comedy!' }]
  },
  {
    id: 20,
    title: 'Sangama',
    poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 8.3,
    tags: ['epic', 'adventurous'],
    platforms: ['amazon'],
    reviews: [{ user: 'Vikram', rating: 8, comment: 'Epic Kannada adventure!' }]
  },
  {
    id: 21,
    title: 'Appu',
    poster: 'https://images.unsplash.com/photo-1474995617642-1f64e464e3fe?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'Kannada',
    rating: 8.1,
    tags: ['funny', 'heartwarming'],
    platforms: ['netflix'],
    reviews: [{ user: 'Neha', rating: 8, comment: 'Pure Kannada humor!' }]
  },
  {
    id: 22,
    title: 'Shravani Subramanya',
    poster: 'https://images.unsplash.com/photo-1532619035944-6d4239960c88?w=300&h=450&fit=crop',
    genre: ['romance'],
    language: 'Kannada',
    rating: 8.4,
    tags: ['romantic', 'beautiful'],
    platforms: ['amazon'],
    reviews: [{ user: 'Pooja', rating: 9, comment: 'Beautiful Kannada romance!' }]
  },
  {
    id: 23,
    title: 'Ganeshana Maduve',
    poster: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 8.0,
    tags: ['thrilling', 'intense'],
    platforms: ['netflix'],
    reviews: [{ user: 'Sanjay', rating: 8, comment: 'Intense Kannada action!' }]
  },
  {
    id: 24,
    title: 'Hosa Belaku',
    poster: 'https://images.unsplash.com/photo-1488522683679-c10005e3b56a?w=300&h=450&fit=crop',
    genre: ['drama'],
    language: 'Kannada',
    rating: 8.6,
    tags: ['emotional', 'powerful'],
    platforms: ['amazon'],
    reviews: [{ user: 'Lakshmi', rating: 9, comment: 'Powerful Kannada drama!' }]
  },
  {
    id: 25,
    title: 'Kanoura Kaassu',
    poster: 'https://images.unsplash.com/photo-1520138696694-f73c9a14e28e?w=300&h=450&fit=crop',
    genre: ['thriller'],
    language: 'Kannada',
    rating: 8.2,
    tags: ['mysterious', 'gripping'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Ashok', rating: 8, comment: 'Gripping Kannada mystery!' }]
  },
  {
    id: 26,
    title: 'Bettada Hoyappa',
    poster: 'https://images.unsplash.com/photo-1429087969512-3d74cb338405?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 7.8,
    tags: ['adventurous', 'exciting'],
    platforms: ['amazon'],
    reviews: [{ user: 'Ramakrishna', rating: 8, comment: 'Exciting Kannada adventure!' }]
  },
  {
    id: 27,
    title: 'Natarang',
    poster: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=300&h=450&fit=crop',
    genre: ['drama'],
    language: 'Kannada',
    rating: 8.8,
    tags: ['artistic', 'culturally rich'],
    platforms: ['netflix'],
    reviews: [{ user: 'Bharathi', rating: 9, comment: 'Masterpiece of Kannada cinema!' }]
  },
  {
    id: 28,
    title: 'Jaguar',
    poster: 'https://images.unsplash.com/photo-1516573898550-23ce63d8cb89?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 8.1,
    tags: ['stylish', 'intense'],
    platforms: ['amazon'],
    reviews: [{ user: 'Rajkumar', rating: 8, comment: 'Stylish Kannada thriller!' }]
  },
  {
    id: 29,
    title: 'Ega',
    poster: 'https://images.unsplash.com/photo-1533109752211-118fcf4e3312?w=300&h=450&fit=crop',
    genre: ['comedy'],
    language: 'Kannada',
    rating: 7.7,
    tags: ['funny', 'entertaining'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Swetha', rating: 8, comment: 'Entertaining Kannada comedy!' }]
  },
  {
    id: 30,
    title: 'Chamundeshwari',
    poster: 'https://images.unsplash.com/photo-1479064466936-d6cbef816fcd?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 8.3,
    tags: ['powerful', 'inspiring'],
    platforms: ['amazon'],
    reviews: [{ user: 'Kavya', rating: 8, comment: 'Powerful Kannada action!' }]
  },
  {
    id: 31,
    title: 'Manasara',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9e3fb523?w=300&h=450&fit=crop',
    genre: ['romance'],
    language: 'Kannada',
    rating: 8.2,
    tags: ['romantic', 'charming'],
    platforms: ['netflix'],
    reviews: [{ user: 'Divya', rating: 9, comment: 'Charming Kannada romance!' }]
  },
  {
    id: 32,
    title: 'Kranti',
    poster: 'https://images.unsplash.com/photo-1489599810694-b5088d18b73e?w=300&h=450&fit=crop',
    genre: ['action', 'thriller'],
    language: 'Kannada',
    rating: 8.7,
    tags: ['darshan', 'powerful', 'intense'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Darshan Fan', rating: 9, comment: 'Darshan delivers incredible performance!' }]
  },
  {
    id: 33,
    title: 'Yajamana',
    poster: 'https://images.unsplash.com/photo-1474995617642-1f64e464e3fe?w=300&h=450&fit=crop',
    genre: ['action', 'drama'],
    language: 'Kannada',
    rating: 8.5,
    tags: ['darshan', 'stylish', 'engaging'],
    platforms: ['amazon'],
    reviews: [{ user: 'Karthik', rating: 9, comment: 'Darshan\'s best work yet!' }]
  },
  {
    id: 34,
    title: 'Kurukshetra',
    poster: 'https://images.unsplash.com/photo-1489599810694-b5088d18b73e?w=300&h=450&fit=crop',
    genre: ['action', 'thriller'],
    language: 'Kannada',
    rating: 8.6,
    tags: ['darshan', 'epic', 'action-packed'],
    platforms: ['netflix'],
    reviews: [{ user: 'Rohan', rating: 9, comment: 'Epic action film with Darshan!' }]
  },
  {
    id: 35,
    title: 'Gajaganana',
    poster: 'https://images.unsplash.com/photo-1532619035944-6d4239960c88?w=300&h=450&fit=crop',
    genre: ['action', 'comedy'],
    language: 'Kannada',
    rating: 8.2,
    tags: ['darshan', 'entertaining', 'fun'],
    platforms: ['amazon'],
    reviews: [{ user: 'Meera', rating: 8, comment: 'Darshan in action-comedy mode!' }]
  },
  {
    id: 36,
    title: 'Saliha',
    poster: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=450&fit=crop',
    genre: ['action', 'thriller'],
    language: 'Kannada',
    rating: 8.4,
    tags: ['darshan', 'intense', 'gripping'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Vikas', rating: 9, comment: 'Darshan at his finest!' }]
  },
  {
    id: 37,
    title: 'Kshatriya',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop',
    genre: ['action'],
    language: 'Kannada',
    rating: 8.3,
    tags: ['darshan', 'powerful', 'thrilling'],
    platforms: ['amazon'],
    reviews: [{ user: 'Anita', rating: 8, comment: 'Classic Darshan action film!' }]
  },
  {
    id: 38,
    title: 'Kiranth',
    poster: 'https://images.unsplash.com/photo-1520138696694-f73c9a14e28e?w=300&h=450&fit=crop',
    genre: ['action', 'thriller'],
    language: 'Kannada',
    rating: 8.1,
    tags: ['darshan', 'intense', 'stylish'],
    platforms: ['netflix'],
    reviews: [{ user: 'Suresh', rating: 8, comment: 'Darshan\'s stylish action thriller!' }]
  },
  {
    id: 39,
    title: 'Rathavara',
    poster: 'https://images.unsplash.com/photo-1429087969512-3d74cb338405?w=300&h=450&fit=crop',
    genre: ['action', 'drama'],
    language: 'Kannada',
    rating: 8.2,
    tags: ['darshan', 'emotional', 'powerful'],
    platforms: ['amazon'],
    reviews: [{ user: 'Pradeep', rating: 8, comment: 'Darshan in powerful drama!' }]
  },
  {
    id: 40,
    title: 'Villain',
    poster: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=300&h=450&fit=crop',
    genre: ['thriller', 'action'],
    language: 'Kannada',
    rating: 8.5,
    tags: ['darshan', 'thrilling', 'suspenseful'],
    platforms: ['netflix', 'amazon'],
    reviews: [{ user: 'Rajiv', rating: 9, comment: 'Darshan\'s thrilling villain role!' }]
  },
  {
    id: 41,
    title: 'Tailor',
    poster: 'https://images.unsplash.com/photo-1532619035944-6d4239960c88?w=300&h=450&fit=crop',
    genre: ['drama'],
    language: 'Kannada',
    rating: 8.0,
    tags: ['emotional', 'craft', 'heartfelt'],
    platforms: ['amazon'],
    reviews: [{ user: 'Sahana', rating: 8, comment: 'A beautifully crafted Kannada drama!' }]
  }
];

function App() {
  const [movies, setMovies] = useState(fallbackMoviesData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovieReview, setSelectedMovieReview] = useState(null);
  const [reviews, setReviews] = useState({});
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [userName, setUserName] = useState('');
  
  // Netflix-like features
  const [darkMode, setDarkMode] = useState(() => 
    localStorage.getItem('darkMode') === 'true'
  );
  const [favorites, setFavorites] = useState(() => 
    JSON.parse(localStorage.getItem('favorites')) || []
  );
  const [watchedMovies, setWatchedMovies] = useState(() =>
    JSON.parse(localStorage.getItem('watchedMovies')) || {}
  );
  const [currentUser, setCurrentUser] = useState(() =>
    localStorage.getItem('currentUser') || 'User'
  );
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [category, setCategory] = useState('all'); // 'all', 'trending', 'toprated'

  const genres = ['comedy', 'thriller', 'horror', 'action', 'drama', 'romance'];
  const languages = ['all', 'English', 'Spanish', 'French', 'Italian', 'Kannada'];

  // Fetch movies from TMDB API
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        if (TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
          console.warn('Please add your TMDB API key to use live data');
          setLoading(false);
          return;
        }

        // Fetch popular movies from TMDB
        const response = await fetch(
          `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
        );
        
        if (!response.ok) throw new Error('Failed to fetch movies');
        
        const data = await response.json();
        
        // Transform TMDB data to our format
        const transformedMovies = data.results.slice(0, 41).map((tmdbMovie, index) => ({
          id: tmdbMovie.id,
          title: tmdbMovie.title,
          poster: tmdbMovie.poster_path 
            ? `${IMAGE_BASE_URL}${tmdbMovie.poster_path}`
            : 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop',
          genre: ['action', 'thriller', 'comedy', 'drama'][index % 4].split(', '),
          language: ['English', 'Spanish', 'French', 'Italian', 'Kannada'][index % 5],
          rating: (tmdbMovie.vote_average / 2).toFixed(1),
          tags: [tmdbMovie.media_type || 'movie', 'featured'],
          platforms: [index % 2 === 0 ? 'netflix' : 'amazon'],
          reviews: [{
            user: 'Viewer',
            rating: Math.round(tmdbMovie.vote_average / 2),
            comment: tmdbMovie.overview.substring(0, 100) + '...'
          }]
        }));

        setMovies(transformedMovies);
        setError(null);
      } catch (err) {
        console.error('Error fetching from TMDB:', err);
        setError('Could not fetch live data. Using fallback movies.');
        setMovies(fallbackMoviesData);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Save dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save watched movies to localStorage
  useEffect(() => {
    localStorage.setItem('watchedMovies', JSON.stringify(watchedMovies));
  }, [watchedMovies]);

  // Save current user to localStorage
  useEffect(() => {
    localStorage.setItem('currentUser', currentUser);
  }, [currentUser]);

  // Helper functions for Netflix features
  const toggleFavorite = (movieId) => {
    setFavorites(prev =>
      prev.includes(movieId)
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  const markAsWatched = (movieId) => {
    setWatchedMovies(prev => ({
      ...prev,
      [movieId]: new Date().toISOString()
    }));
  };

  const getContinueWatching = () => {
    return movies.filter(movie => watchedMovies[movie.id])
      .sort((a, b) => new Date(watchedMovies[b.id]) - new Date(watchedMovies[a.id]))
      .slice(0, 6);
  };

  const getTrendingMovies = () => {
    return [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);
  };

  const getRecommended = () => {
    const favGenres = new Set();
    favorites.forEach(fId => {
      const movie = movies.find(m => m.id === fId);
      if (movie) movie.genre.forEach(g => favGenres.add(g));
    });
    
    if (favGenres.size === 0) return getTrendingMovies();
    
    return movies.filter(movie =>
      movie.genre.some(g => favGenres.has(g)) && 
      !favorites.includes(movie.id)
    ).slice(0, 10);
  };

  // Filter and sort movies
  const filteredMovies = useMemo(() => {
    let result = movies;

    // Filter by search query
    if (searchQuery.trim()) {
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by genres
    if (selectedGenres.length > 0) {
      result = result.filter(movie =>
        movie.genre.some(g => selectedGenres.includes(g))
      );
    }

    // Filter by language
    if (selectedLanguage !== 'all') {
      result = result.filter(movie => movie.language === selectedLanguage);
    }

    // Filter by favorites
    if (showFavoritesOnly) {
      result = result.filter(movie => favorites.includes(movie.id));
    }

    // Filter by category
    if (category === 'trending') {
      result = result.sort((a, b) => b.rating - a.rating).slice(0, 20);
    } else if (category === 'toprated') {
      result = result.sort((a, b) => b.rating - a.rating);
    }

    // Sort
    if (sortBy === 'rating' && category !== 'trending' && category !== 'toprated') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'a-z') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'z-a') {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [selectedGenres, selectedLanguage, sortBy, searchQuery, movies]);

  const toggleGenre = (genre) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const handleAddReview = () => {
    if (!userName.trim() || !reviewText.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    const movieId = selectedMovieReview.id;
    setReviews(prev => ({
      ...prev,
      [movieId]: [...(prev[movieId] || selectedMovieReview.reviews || []), {
        user: userName,
        rating: reviewRating,
        comment: reviewText
      }]
    }));
    
    setReviewText('');
    setUserName('');
    setReviewRating(5);
  };

  const getAllReviews = () => {
    if (!selectedMovieReview) return [];
    return reviews[selectedMovieReview.id] || selectedMovieReview.reviews || [];
  };

  return (
    <div className="app">
      <div className="gradient-background"></div>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="title">LavenderFlix</h1>
          <p className="subtitle">Discover Your Next Favorite Film</p>
        </div>
        <div className="header-actions">
          {/* Dark Mode Toggle */}
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* User Profile */}
          <div className="user-profile">
            <span className="user-icon">👤</span>
            <input
              type="text"
              className="user-input"
              value={currentUser}
              onChange={(e) => setCurrentUser(e.target.value)}
              placeholder="Enter name"
              maxLength="15"
            />
          </div>

          {/* Favorites Button */}
          <button
            className={`favorites-btn ${showFavoritesOnly ? 'active' : ''}`}
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          >
            ❤️ ({favorites.length})
          </button>
        </div>
      </header>

      {/* Category Navigation */}
      <section className="category-section">
        <div className="category-nav">
          <button
            className={`category-btn ${category === 'all' ? 'active' : ''}`}
            onClick={() => setCategory('all')}
          >
            All Movies
          </button>
          <button
            className={`category-btn ${category === 'trending' ? 'active' : ''}`}
            onClick={() => setCategory('trending')}
          >
            🔥 Trending
          </button>
          <button
            className={`category-btn ${category === 'toprated' ? 'active' : ''}`}
            onClick={() => setCategory('toprated')}
          >
            ⭐ Top Rated
          </button>
        </div>
      </section>

      {/* Continue Watching Section */}
      {getContinueWatching().length > 0 && (
        <section className="continue-watching-section">
          <h2 className="section-title">Continue Watching</h2>
          <div className="carousel-container">
            {getContinueWatching().map(movie => (
              <div 
                key={movie.id} 
                className="carousel-item"
                onClick={() => setSelectedMovieReview(movie)}
              >
                <img src={movie.poster} alt={movie.title} className="carousel-poster" />
                <div className="carousel-title">{movie.title}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search Bar Section */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search movies by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          {searchQuery && (
            <p className="search-results-info">
              Found {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </section>

      {/* Filters Section */}
      <section className="filters-section">
        <div className="filters-container">
          {/* Genre Filters */}
          <div className="filter-group">
            <h3 className="filter-label">Genres</h3>
            <div className="genre-buttons">
              {genres.map(genre => (
                <button
                  key={genre}
                  className={`filter-btn ${selectedGenres.includes(genre) ? 'active' : ''}`}
                  onClick={() => toggleGenre(genre)}
                >
                  {genre.charAt(0).toUpperCase() + genre.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Language Filter */}
          <div className="filter-group">
            <h3 className="filter-label">Language</h3>
            <select
              className="select-filter"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang} value={lang}>
                  {lang === 'all' ? 'All Languages' : lang}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="filter-group">
            <h3 className="filter-label">Sort By</h3>
            <select
              className="select-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rating">Highest Rated</option>
              <option value="a-z">Title: A – Z</option>
              <option value="z-a">Title: Z – A</option>
            </select>
          </div>
        </div>
      </section>

      {/* Movie Grid */}
      <section className="movies-section">
        {loading && (
          <div className="loading-spinner">
            <p>Loading movies...</p>
          </div>
        )}
        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
            <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>To use live TMDB data, add your API key to App.jsx line 5</p>
          </div>
        )}
        <div className="movies-grid">
          {filteredMovies.length > 0 ? (
            filteredMovies.map(movie => (
              <div 
                key={movie.id} 
                className="movie-card"
              >
                <div className="movie-poster-container">
                  <img src={movie.poster} alt={movie.title} className="movie-poster" />
                  <div className="movie-overlay">
                    <div className="rating-badge">{movie.rating}</div>
                    {watchedMovies[movie.id] && <div className="watched-badge">✓ Watched</div>}
                  </div>
                  <div className="movie-cover-title">
                    <span>{movie.title}</span>
                  </div>
                  <button 
                    className={`favorite-btn ${favorites.includes(movie.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(movie.id);
                    }}
                  >
                    {favorites.includes(movie.id) ? '❤️' : '🤍'}
                  </button>
                  <button 
                    className="play-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      markAsWatched(movie.id);
                      setSelectedMovieReview(movie);
                    }}
                  >
                    ▶️ Play
                  </button>
                </div>
                <div className="movie-info">
                  <h3 className="movie-title">{movie.title}</h3>
                  <div className="movie-meta">
                    <span className="language">{movie.language}</span>
                    <span className="genre">{movie.genre.map(g => g.charAt(0).toUpperCase() + g.slice(1)).join(', ')}</span>
                  </div>
                  <div className="platforms">
                    {movie.platforms && movie.platforms.map(platform => (
                      <span key={platform} className={`platform-badge ${platform}`}>
                        {platform === 'netflix' ? '🎬 Netflix' : '📺 Prime'}
                      </span>
                    ))}
                  </div>
                  <div className="tags">
                    {movie.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No movies found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Review Section */}
      {selectedMovieReview && (
        <section className="review-section">
          <div className="review-container">
            <div className="review-header">
              <h2>Reviews for "{selectedMovieReview.title}"</h2>
              <button 
                className="close-btn"
                onClick={() => setSelectedMovieReview(null)}
              >
                ✕
              </button>
            </div>

            {/* Add Review Form */}
            <div className="add-review-form">
              <h3>Share Your Thoughts</h3>
              <input
                type="text"
                placeholder="Your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="review-input"
              />
              <textarea
                placeholder="Write your review..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="review-textarea"
                rows="4"
              />
              <div className="review-form-bottom">
                <div className="rating-select">
                  <label>Rating: </label>
                  <select 
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="rating-select-input"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(r => (
                      <option key={r} value={r}>{r} ⭐</option>
                    ))}
                  </select>
                </div>
                <button 
                  className="submit-review-btn"
                  onClick={handleAddReview}
                >
                  Post Review
                </button>
              </div>
            </div>

            {/* Reviews List */}
            <div className="reviews-list">
              <h3>All Reviews ({getAllReviews().length})</h3>
              {getAllReviews().length > 0 ? (
                getAllReviews().map((review, index) => (
                  <div key={index} className="review-item">
                    <div className="review-header-item">
                      <span className="reviewer-name">{review.user}</span>
                      <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About LavenderFlix</h4>
            <p>Your premium movie discovery platform with a curated collection of films from around the world.</p>
          </div>
          <div className="footer-section">
            <h4>Streaming Platforms</h4>
            <ul>
              <li>🎬 Netflix</li>
              <li>📺 Amazon Prime Video</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Languages</h4>
            <ul>
              <li>English</li>
              <li>Kannada</li>
              <li>Spanish</li>
              <li>French</li>
              <li>Italian</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 LavenderFlix. All rights reserved. Made with 💜 for movie lovers.</p>
        </div>
      </footer>
    </div>
  );
}

export default App
