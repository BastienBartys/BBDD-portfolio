import React from 'react';
import { ProjectCardProps } from '../../types';
import { ProjectIcons } from '../ProjectIcons/ProjectIcons';

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="flex col-span-2 row-span-2 w-full h-full bg-[#f5f5f5] bg-opacity-50 rounded-xl shadow-sm p-4">
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 font-sans">
            {project.name}
          </h3>
          <p className="text-sm text-black-600 leading-relaxed font-sans">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}; 