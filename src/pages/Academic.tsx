import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Calendar, MapPin, X, Award, BookOpen, Target } from 'lucide-react';
import { useState } from 'react';

export default function Academic() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const achievements = [
    {
      id: 1,
      title: 'Academic Excellence Award 2024',
      date: 'June 2024',
      location: 'Chittagong Grammar School',
      description: 'Achieved outstanding grades across all subjects with special recognition in Mathematics and Science. Maintained consistent academic performance throughout the year.',
      images: [
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80',
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80'
      ]
    },
    {
      id: 2,
      title: 'Mathematics Competition Winner',
      date: 'March 2024',
      location: 'Inter-School Mathematics Olympiad',
      description: 'First place in the Grade 7 Mathematics Competition, demonstrating strong problem-solving skills and analytical thinking.',
      images: [
        'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
        'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=800&q=80'
      ]
    },
    {
      id: 3,
      title: 'Science Fair Excellence',
      date: 'February 2024',
      location: 'Chittagong Science Exhibition',
      description: 'Presented an innovative science project on renewable energy, receiving top honors for creativity and scientific approach.',
      images: [
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
        'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80'
      ]
    },
    {
      id: 4,
      title: 'English Language Proficiency',
      date: 'December 2023',
      location: 'British Council Assessment',
      description: 'Demonstrated exceptional English language skills, scoring in the top percentile for both written and spoken English.',
      images: [
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
        'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80'
      ]
    },
    {
      id: 5,
      title: 'Perfect Attendance Award',
      date: 'November 2023',
      location: 'Chittagong Grammar School',
      description: 'Recognized for perfect attendance and consistent dedication to academic responsibilities throughout the academic term.',
      images: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80'
      ]
    },
    {
      id: 6,
      title: 'Best Student Award',
      date: 'June 2023',
      location: 'Chittagong Grammar School',
      description: 'Overall best student award for Grade 6, recognizing academic excellence, leadership qualities, and positive attitude.',
      images: [
        'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&q=80',
        'https://images.unsplash.com/photo-1519406596751-0a3ccc4937fe?w=800&q=80'
      ]
    }
  ];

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
            <div className="text-6xl">🎓</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Academic Excellence
              </h1>
              <p className="text-xl text-cyan-400">
                Dedicated to learning and intellectual growth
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
                    src={achievement.images[0]}
                    alt={achievement.title}
                    className="w-full h-[400px] object-cover group-hover:scale-110 transition-all duration-700 cursor-pointer"
                    onClick={() => setSelectedImage(achievement.images[0])}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent"></div>
                  
                  {/* Achievement Badge */}
                  <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-cyan-500/90 backdrop-blur-sm text-gray-950 text-sm font-bold flex items-center gap-2">
                    <Award size={16} />
                    Achievement
                  </div>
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
