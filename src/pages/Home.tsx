import { Link } from 'react-router-dom';
import { Trophy, Mail, MapPin, GraduationCap, Target, ChevronRight, Globe, Zap, BookOpen } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import AchievementCard from '../components/AchievementCard';

export default function Home() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const achievements = [
    {
      id: 'academic',
      name: 'Academic Excellence',
      description: 'Consistent academic performance with strong grades across all subjects. Dedicated to learning and intellectual growth.',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
      achievementCount: 6
    },
    {
      id: 'golf',
      name: 'Golf',
      description: 'My primary passion. Golf has taught me patience, precision, and the art of strategic thinking.',
      image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80',
      achievementCount: 8
    },
    {
      id: 'basketball',
      name: 'Basketball',
      description: 'Teamwork and leadership on the court. Building connections through competitive play.',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
      achievementCount: 3
    },
    {
      id: 'table-tennis',
      name: 'Table Tennis',
      description: 'Quick reflexes and mental agility. A sport that demands split-second decisions.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      achievementCount: 4
    },
    {
      id: 'football',
      name: 'Football',
      description: 'Team strategy and endurance on the field. Building fitness and competitive spirit through the beautiful game.',
      image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
      achievementCount: 3
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-gray-900 to-purple-900/20"></div>

        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-slide-up">
                Aarhan Zaeem Rahman
              </h1>
              <p className="text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-semibold mb-4 animate-slide-up delay-200">
                Student • Athlete • Entrepreneur
              </p>
              <p className="text-xl text-gray-300 mb-2 animate-slide-up delay-300">
                Grade 7 • Chittagong Grammar School
              </p>
              <p className="text-lg text-gray-400 mb-8 animate-slide-up delay-400">
                British Curriculum • USA Citizen
              </p>
              <div className="flex flex-wrap gap-3 text-gray-400 mb-12 animate-slide-up delay-500 justify-center md:justify-start">
                <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-lg">
                  <MapPin size={18} />
                  <span>Chittagong, Bangladesh</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-lg">
                  <Globe size={18} />
                  <span>International Background</span>
                </div>
              </div>
              <a
                href="#achievements"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 animate-slide-up delay-500"
              >
                Explore Achievements
                <ChevronRight size={20} />
              </a>
            </div>

            <div className="animate-slide-in-right flex justify-center md:justify-end">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl blur-2xl opacity-30 animate-pulse"></div>
                <img
                  src="/Pictures/Profile picture/Profile.jpeg"
                  alt="Aarhan Zaeem Rahman"
                  className="relative w-full h-full object-cover rounded-2xl border-2 border-cyan-400/50 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section id="highlights" className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-cyan-500/50 rounded-xl p-8 transition-all hover:translate-y-[-4px]">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500/40 transition-colors">
                <Globe className="text-blue-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">International Background</h3>
              <p className="text-gray-400">
                Born in the USA, educated in Brooklyn and Jacksonville. Now bringing a global perspective to Chittagong, Bangladesh.
              </p>
            </div>

            <div className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-cyan-500/50 rounded-xl p-8 transition-all hover:translate-y-[-4px]">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/40 transition-colors">
                <Trophy className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Athletic Excellence</h3>
              <p className="text-gray-400">
                Multi-sport athlete with achievements in golf, table tennis, and basketball. Golf is my passion and specialty.
              </p>
            </div>

            <div className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-cyan-500/50 rounded-xl p-8 transition-all hover:translate-y-[-4px]">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/40 transition-colors">
                <Zap className="text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Future Vision</h3>
              <p className="text-gray-400">
                Aspiring entrepreneur combining academic excellence with athletic discipline to become a successful businessman.
              </p>
            </div>
          </div>
        </div>
      </section> */}

       <section id="about" className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            {/* Text Content - Right Side */}
            <div className="lg:w-1/2 space-y-6">
              <div className="bg-gray-800/30 backdrop-blur-sm border-l-4 border-cyan-500 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Globe className="text-cyan-400" size={28} />
                  International Background
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Born in the USA, I bring a global perspective to Chittagong, Bangladesh. Currently in Grade 7 at Chittagong Grammar School, following the British Curriculum.
                </p>
              </div>

              <div className="bg-gray-800/30 backdrop-blur-sm border-l-4 border-cyan-500 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Trophy className="text-cyan-400" size={28} />
                  Athletic Excellence
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Multi-sport athlete with a passion for golf, table tennis, and basketball. Golf is my specialty, teaching me discipline, precision, and strategic thinking that extends beyond the course.
                </p>
              </div>

              <div className="bg-gray-800/30 backdrop-blur-sm border-l-4 border-cyan-500 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Target className="text-cyan-400" size={28} />
                  Future Vision
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Aspiring entrepreneur combining academic excellence with athletic discipline. I believe success comes from balancing strong academics, physical fitness, and personal growth.
                </p>
              </div>
            </div>

            {/* Image - Left Side */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl blur-2xl opacity-20"></div>
                <img
                  src="/Pictures/aboout me/About me.jpeg"
                  alt="About Aarhan"
                  className="relative w-full h-auto object-cover rounded-2xl border-2 border-cyan-400/50 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="education" className="py-20 bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-3">Education</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-12">
            <div className="relative">
              <div className="flex gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4 border-2 border-blue-400 shadow-lg">
                    <GraduationCap className="text-white" size={28} />
                  </div>
                  <div className="hidden md:block w-1 h-32 bg-gradient-to-b from-blue-500 to-transparent"></div>
                </div>
                <div className="pb-12 flex-1">
                  <p className="text-cyan-400 font-semibold mb-2">Current</p>
                  <h3 className="text-3xl font-bold text-white mb-2">Chittagong Grammar School</h3>
                  <p className="text-lg text-gray-300 mb-1">Secondary Education - Grade 7</p>
                  <p className="text-cyan-400 font-semibold mb-3">British Curriculum</p>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin size={18} />
                    <span>Chittagong, Bangladesh</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="flex gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center mb-4 border-2 border-cyan-400 shadow-lg">
                    <BookOpen className="text-white" size={28} />
                  </div>
                  <div className="hidden md:block w-1 h-32 bg-gradient-to-b from-cyan-500 to-transparent"></div>
                </div>
                <div className="pb-12 flex-1">
                  <p className="text-cyan-400 font-semibold mb-2">Completed</p>
                  <h3 className="text-3xl font-bold text-white mb-2">Bartram Springs Elementary School</h3>
                  <p className="text-lg text-gray-300 mb-3">Primary Education</p>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin size={18} />
                    <span>Jacksonville, Florida, USA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="flex gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4 border-2 border-purple-400 shadow-lg">
                    <BookOpen className="text-white" size={28} />
                  </div>
                </div>
                <div className="pb-12 flex-1">
                  <p className="text-cyan-400 font-semibold mb-2">Completed</p>
                  <h3 className="text-3xl font-bold text-white mb-2">Brooklyn Public School</h3>
                  <p className="text-lg text-gray-300 mb-3">Primary Education - Early Foundation</p>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin size={18} />
                    <span>Brooklyn, New York, USA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      <section 
        ref={sectionRef}
        id="achievements" 
        className="py-24 md:py-32 bg-gray-900/50 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-4 block">
              Achievements
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Sports & Excellence
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Click on any sport to explore my achievements and milestones in that discipline.
            </p>
          </div>

          {/* Sports Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <AchievementCard
                key={achievement.id}
                id={achievement.id}
                name={achievement.name}
                image={achievement.image}
                description={achievement.description}
                achievementCount={achievement.achievementCount}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Let's connect and discuss opportunities
          </p>

          <a
            href="mailto:aarhanzaeem8813@gmail.com"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105"
          >
            <Mail size={24} />
            aarhanzaeem8813@gmail.com
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>© 2024 Aarhan Zaeem Rahman. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
