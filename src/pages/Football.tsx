import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Calendar, MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Football() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({});

  const achievements = [
    {
      id: 1,
      title: 'Inter-School Football Championship',
      date: 'April 2024',
      location: 'Chittagong Youth Stadium',
      description: 'Contributed to team victory as midfielder with excellent passing and defensive play. Demonstrated strong teamwork and field awareness throughout the tournament.',
      images: [
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=compress&cs=tinysrgb&w=800',
        'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?auto=compress&cs=tinysrgb&w=800',
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 2,
      title: 'School Football League',
      date: 'January 2024',
      location: 'Chittagong Grammar School',
      description: 'Key player in winning the school football league. Recognized for consistent performance and positive team contribution.',
      images: [
        'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?auto=compress&cs=tinysrgb&w=800',
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 3,
      title: 'Best Team Player Award',
      date: 'November 2023',
      location: 'Chittagong Sports Club',
      description: 'Received recognition for outstanding teamwork, sportsmanship, and dedication to the sport. Enhanced physical fitness and coordination through football.',
      images: [
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=compress&cs=tinysrgb&w=800',
        'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?auto=compress&cs=tinysrgb&w=800',
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=compress&cs=tinysrgb&w=800'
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
            <div className="text-6xl">⚽</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Football Achievements
              </h1>
              <p className="text-xl text-cyan-400">
                Team strategy and endurance on the field
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-lg p-6 mt-6">
            <p className="text-gray-300 leading-relaxed">
              Football has enhanced my understanding of teamwork and strategic play. As a midfielder, I've learned the importance of coordination, endurance, and quick decision-making. The beautiful game has taught me discipline, physical fitness, and how to work effectively with teammates towards a common goal.
            </p>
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
