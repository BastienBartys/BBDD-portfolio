import React from 'react';
import { Project } from '../../types';
import { ProjectCard } from '../ProjectCard/ProjectCard';

interface ProjectGridProps {
  projects: Project[];
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {

  return (
    <div id="Master frame" className="relative flex flex-1 inset-0">
    {/* Grid master frame */}

      <div id="content-wrapper" className="w-full p-4 pl-[48px] z-10 overflow-auto overlay-scroll">
      {/* Wrapper for z-index */}
        
          <div className="aspect-square w-full grid grid-cols-8 grid-rows-8 gap-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
      </div>

      {/* Background - behind everything */}
      <div id="added-background" className="absolute z-0 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>

    </div>
    );
  };