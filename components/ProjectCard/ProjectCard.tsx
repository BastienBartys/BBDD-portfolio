import React from 'react';
import { ProjectCardProps } from '../../types';
import { ProjectIcons } from '../ProjectIcons/ProjectIcons';

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="relative overflow-hidden flex p-4 items-start col-span-2 row-span-2 w-full h-full bg-[#f5f5f5] bg-opacity-50 rounded-xl shadow-sm font-sans leading-[20px]">
      <h3>{project.name}</h3>
      <div className='absolute align-left ml-[24px] mt-[52px] w-full h-full rounded-tl-lg bg-black thumbnail-shadows'></div>
      </div>
  );
}; 
