'use client';

import { useState } from 'react';
import type { Project, Theme } from '@/lib/types';
import { Button } from '@/components/ui/button';
import ProjectCard from './project-card';
import ThemeIcon from '../theme-icon';

interface ProjectListProps {
  projects: Project[];
}

const themes: Theme[] = ['Kesehatan', 'Pengelolaan Sampah', 'Smart City', 'Transportasi Ramah Lingkungan'];

export default function ProjectList({ projects }: ProjectListProps) {
  const [activeFilter, setActiveFilter] = useState<Theme | 'All'>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.theme === activeFilter);

  return (
    <section>
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        <Button
          variant={activeFilter === 'All' ? 'default' : 'secondary'}
          onClick={() => setActiveFilter('All')}
          className="rounded-full"
        >
          All Projects
        </Button>
        {themes.map((theme) => (
          <Button
            key={theme}
            variant={activeFilter === theme ? 'default' : 'secondary'}
            onClick={() => setActiveFilter(theme)}
            className="rounded-full"
          >
            <ThemeIcon theme={theme} className="mr-2" />
            {theme}
          </Button>
        ))}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No projects found for this theme.</p>
        </div>
      )}
    </section>
  );
}
