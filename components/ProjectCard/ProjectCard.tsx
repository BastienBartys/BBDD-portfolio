import React from 'react';
import { ProjectCardProps } from '../../types';
import { ProjectIcons } from '../ProjectIcons/ProjectIcons';

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center space-x-4 mb-4">
        <div className={`${project.color} rounded-lg p-3 text-white`}>
          {React.createElement(ProjectIcons[project.iconKey])}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 font-sans">
            {project.name}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed font-sans">
            {project.description}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}; 