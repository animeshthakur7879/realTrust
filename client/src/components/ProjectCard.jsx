import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProjectCard = ({ project }) => {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
          <Button variant="accent" size="sm" className="w-full">
            View Details
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
      <div className="p-6">
       
        <h3 className="text-xl font-display font-bold text-foreground mb-2">
          {project.name}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
