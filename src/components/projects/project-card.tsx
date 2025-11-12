import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Project } from '@/lib/types';
import { Star, ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 shadow-md hover:shadow-xl hover:border-primary">
        <CardHeader className="p-0 relative">
          <div className="relative h-48 w-full">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={project.dataAiHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
             <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
              {project.theme}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <CardTitle className="text-lg font-headline mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </CardTitle>
           <div className="flex items-center gap-1 text-yellow-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mb-2 font-medium">{project.team[0].name}'s Team</p>
          <CardDescription className="text-sm">{project.shortDescription}</CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="text-primary font-semibold text-sm flex items-center group-hover:underline">
            Lihat Detail Capstone
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}