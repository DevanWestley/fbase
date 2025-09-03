import { notFound } from 'next/navigation';
import Image from 'next/image';
import { projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import ThemeIcon from '@/components/theme-icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, User } from 'lucide-react';
import SuccessionTool from '@/components/projects/succession-tool';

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

  return (
    <div className="container mx-auto px-4 py-8">
      <article>
        <div className="mb-8">
          <Badge variant="secondary" className="flex items-center gap-2 w-fit mb-4">
            <ThemeIcon theme={project.theme} />
            {project.theme}
          </Badge>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            {project.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8 shadow-md">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                data-ai-hint={project.dataAiHint}
                sizes="(max-width: 1024px) 100vw, 67vw"
              />
            </div>
            <div className="prose prose-lg max-w-none text-foreground">
              <h2 className="font-headline text-2xl font-semibold mb-4 border-b pb-2">About the Project</h2>
              <p>{project.details}</p>
            </div>
          </div>

          <aside className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Project Team</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {project.team.map((member) => (
                    <li key={member.name} className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                        <a href={`mailto:${member.contact}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {member.contact}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <SuccessionTool projectDetails={project.details} />
          </aside>
        </div>
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}
