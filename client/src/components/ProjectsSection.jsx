import { projects } from '@/data/mockData';
import ProjectCard from './ProjectCard';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getProjects } from '../features/admin/adminSlice';

const ProjectsSection = () => {

  const {rprojects} = useSelector((state) => state.admin);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProjects());
  } , []);

  console.log(rprojects)

  return (
    <section id="projects" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Our Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Our Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our latest software development projects across various industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rprojects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
