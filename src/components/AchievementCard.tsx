import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface AchievementCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  achievementCount: number;
  index: number;
}

const AchievementCard = ({ id, name, image, description, achievementCount, index }: AchievementCardProps) => {
  return (
    <Link
      to={`/${id}`}
      className="group relative overflow-hidden rounded-2xl hover-lift transition-all duration-700 opacity-0 translate-y-10 animate-fade-up"
      style={{ animationDelay: `${index * 150 + 200}ms` }}
    >
      {/* Image */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-cyan-500/90 text-gray-950 text-xs font-medium">
          {achievementCount} Achievements
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {name}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium">
          <span>View Achievements</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
};

export default AchievementCard;
