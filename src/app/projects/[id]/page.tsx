
import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import ProjectDetails from '@/components/projects/project-details';

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}
