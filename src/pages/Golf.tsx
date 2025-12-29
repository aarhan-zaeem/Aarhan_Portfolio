import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Calendar, MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Golf() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({});

  const achievements = [
    {
      id: 1,
      title: 'Junior Golf Championship 2024',
      date: 'March 2024',
      location: 'Chittagong Golf Club',
      description: 'First place in the Under-14 category with a score of 72 over 18 holes. Demonstrated exceptional putting skills and course management.',
      images: [
        'https://images.pexels.com/photos/1325735/pexels-photo-1325735.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1409004/pexels-photo-1409004.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/54122/pexels-photo-54122.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 2,
      title: 'Regional Golf Tournament',
      date: 'January 2024',
      location: 'Bangladesh Golf Federation',
      description: 'Second place finish in the regional tournament competing against 50+ junior golfers from across Bangladesh.',
      images: [
        'https://images.pexels.com/photos/1409004/pexels-photo-1409004.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/914682/pexels-photo-914682.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 3,
      title: 'School Golf Championship',
      date: 'November 2023',
      location: 'Chittagong Grammar School',
      description: 'Won the inter-school golf championship representing CGS. Achieved the lowest handicap among all participants.',
      images: [
        'https://images.pexels.com/photos/54122/pexels-photo-54122.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1325735/pexels-photo-1325735.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 4,
      title: 'Best Young Golfer Award',
      date: 'September 2023',
      location: 'Chittagong Sports Club',
      description: 'Received recognition for consistent performance and sportsmanship throughout the season.',
      images: [
        'https://images.pexels.com/photos/1409004/golf-1409004.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/54122/pexels-photo-54122.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1325735/pexels-photo-1325735.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    }
  ];

  const handlePrevImage = (achievementId: number, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [achievementId]: ((prev[achievementId] || 0) - 1 + totalImages) % totalImages
    }));
  };

  const handleNextImage = (achievementId: number, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [achievementId]: ((prev[achievementId] || 0) + 1) % totalImages
    }));
  };

  return (
    <div className="min-h-screen bg-gray-950 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-6xl">⛳</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Golf Achievements
              </h1>
              <p className="text-xl text-cyan-400">
                My favorite sport - where precision meets passion
              </p>
            </div>
          </div>

          
        </div>

        <div className="space-y-24">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center opacity-0 animate-fade-up`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Image Section */}
              <div className="w-full lg:w-1/2 group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={achievement.images[currentImageIndex[achievement.id] || 0]}
                    alt={achievement.title}
                    className="w-full h-[400px] object-cover group-hover:scale-110 transition-all duration-700 cursor-pointer"
                    onClick={() => setSelectedImage(achievement.images[currentImageIndex[achievement.id] || 0])}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent"></div>
                  
                  {/* Achievement Badge */}
                  <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-cyan-500/90 backdrop-blur-sm text-gray-950 text-sm font-bold flex items-center gap-2">
                    <Trophy size={16} />
                    Achievement
                  </div>

                  {/* Navigation Arrows */}
                  {achievement.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrevImage(achievement.id, achievement.images.length);
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-950/80 hover:bg-cyan-500/90 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNextImage(achievement.id, achievement.images.length);
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-950/80 hover:bg-cyan-500/90 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </>
                  )}

                  {/* Image Indicators */}
                  {achievement.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {achievement.images.map((_, imgIndex) => (
                        <button
                          key={imgIndex}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(prev => ({ ...prev, [achievement.id]: imgIndex }));
                          }}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            (currentImageIndex[achievement.id] || 0) === imgIndex
                              ? 'bg-cyan-500 w-8'
                              : 'bg-white/50 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                    {achievement.title}
                  </h3>
                  
                  <div className="flex flex-col gap-3 mb-6">
                    <div className="flex items-center gap-3 text-cyan-400">
                      <Calendar size={18} className="flex-shrink-0" />
                      <span className="text-gray-300">{achievement.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-cyan-400">
                      <MapPin size={18} className="flex-shrink-0" />
                      <span className="text-gray-300">{achievement.location}</span>
                    </div>
                  </div>

                  <div className="relative pl-6 border-l-4 border-cyan-500/50">
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Achievement"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
}
